-- =====================================================================
-- Libro de Reclamaciones virtual de Towers Perú (Ley 29571, D.S. 011-2011-PCM)
--
-- PARA QUÉ ES
--   Guarda los reclamos y quejas que los consumidores llenan en la página
--   /libro-de-reclamaciones de towers.com.pe. SOLO para el proyecto de Supabase de Perú.
--
-- CÓMO SE USA
--   1. Se pega UNA sola vez, completo, en el editor SQL del proyecto de Supabase de Perú
--      (SQL Editor > New query > Run). Se puede volver a correr sin problema.
--   2. La página NO lee ni escribe la tabla directamente: solo puede llamar a la función
--      public.registrar_reclamo(datos), que valida todo y devuelve el número de hoja.
--   3. El equipo ve y responde los reclamos en el Table Editor de Supabase
--      (tabla libro_reclamaciones). Las columnas de gestión son:
--        estado                 recibido / en_proceso / respondido
--        respuesta              lo que Towers respondió al consumidor
--        respondido_en          fecha y hora de la respuesta
--        constancia_enviada_en  cuándo se mandó la copia al correo del consumidor
--   4. public.ping() sirve para un aviso semanal que evite que el plan gratis se pause
--      por inactividad.
-- =====================================================================

create table if not exists public.libro_reclamaciones (
  id bigint generated always as identity primary key,
  numero text not null unique,
  creado_en timestamptz not null default now(),

  -- 1. Identificación del consumidor
  nombre text not null,
  tipo_documento text not null,
  documento text not null,
  domicilio text not null,
  telefono text not null,
  correo text not null,
  es_menor boolean not null default false,
  nombre_representante text,
  documento_representante text,

  -- 2. Bien contratado
  tipo_bien text not null check (tipo_bien in ('Producto', 'Servicio')),
  monto numeric(12,2) check (monto is null or monto >= 0),
  descripcion_bien text not null,

  -- 3. Detalle del reclamo
  tipo_reclamo text not null check (tipo_reclamo in ('Reclamo', 'Queja')),
  detalle text not null,
  pedido text not null,
  acepta_privacidad boolean not null,

  -- Gestión del equipo
  estado text not null default 'recibido' check (estado in ('recibido', 'en_proceso', 'respondido')),
  respuesta text,
  respondido_en timestamptz,
  constancia_enviada_en timestamptz
);

create index if not exists libro_reclamaciones_documento_creado_idx
  on public.libro_reclamaciones (documento, creado_en desc);

-- Tabla cerrada: con RLS activo y SIN políticas, nadie (anon ni authenticated) lee ni escribe directo.
alter table public.libro_reclamaciones enable row level security;
revoke all on table public.libro_reclamaciones from anon, authenticated;

create sequence if not exists public.libro_reclamaciones_numero_seq;
revoke all on sequence public.libro_reclamaciones_numero_seq from anon, authenticated;

-- ---------------------------------------------------------------------
-- Registrar un reclamo (única puerta de entrada desde la página)
-- ---------------------------------------------------------------------
create or replace function public.registrar_reclamo(datos jsonb)
returns table (numero text, creado_en timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_nombre text := btrim(coalesce(datos->>'nombre', ''));
  v_tipo_documento text := btrim(coalesce(datos->>'tipo_documento', ''));
  v_documento text := btrim(coalesce(datos->>'documento', ''));
  v_domicilio text := btrim(coalesce(datos->>'domicilio', ''));
  v_telefono text := btrim(coalesce(datos->>'telefono', ''));
  v_correo text := btrim(coalesce(datos->>'correo', ''));
  v_es_menor boolean := coalesce((datos->>'es_menor')::boolean, false);
  v_nombre_rep text := nullif(btrim(coalesce(datos->>'nombre_representante', '')), '');
  v_documento_rep text := nullif(btrim(coalesce(datos->>'documento_representante', '')), '');
  v_tipo_bien text := btrim(coalesce(datos->>'tipo_bien', ''));
  v_monto numeric(12,2);
  v_descripcion text := btrim(coalesce(datos->>'descripcion_bien', ''));
  v_tipo_reclamo text := btrim(coalesce(datos->>'tipo_reclamo', ''));
  v_detalle text := btrim(coalesce(datos->>'detalle', ''));
  v_pedido text := btrim(coalesce(datos->>'pedido', ''));
  v_acepta boolean := coalesce((datos->>'acepta_privacidad')::boolean, false);
  v_numero text;
  v_creado timestamptz;
  v_recientes integer;
begin
  if datos is null or jsonb_typeof(datos) <> 'object' then
    raise exception using errcode = '22023', message = 'No recibimos los datos del reclamo. Intenta de nuevo.';
  end if;

  -- Obligatorios
  if v_nombre = '' then raise exception using errcode = '22023', message = 'Escribe tu nombre completo.'; end if;
  if v_tipo_documento = '' then raise exception using errcode = '22023', message = 'Elige el tipo de documento.'; end if;
  if v_documento = '' then raise exception using errcode = '22023', message = 'Escribe tu número de documento.'; end if;
  if v_domicilio = '' then raise exception using errcode = '22023', message = 'Escribe tu domicilio.'; end if;
  if v_telefono = '' then raise exception using errcode = '22023', message = 'Escribe tu teléfono.'; end if;
  if v_correo = '' then raise exception using errcode = '22023', message = 'Escribe tu correo electrónico.'; end if;
  if v_tipo_bien not in ('Producto', 'Servicio') then
    raise exception using errcode = '22023', message = 'Elige si el reclamo es sobre un producto o un servicio.';
  end if;
  if v_descripcion = '' then raise exception using errcode = '22023', message = 'Describe el producto o servicio.'; end if;
  if v_tipo_reclamo not in ('Reclamo', 'Queja') then
    raise exception using errcode = '22023', message = 'Elige si es un reclamo o una queja.';
  end if;
  if v_detalle = '' then raise exception using errcode = '22023', message = 'Escribe el detalle de tu reclamo o queja.'; end if;
  if v_pedido = '' then raise exception using errcode = '22023', message = 'Escribe qué pides a Towers (tu pedido).'; end if;
  if v_es_menor and (v_nombre_rep is null or v_documento_rep is null) then
    raise exception using errcode = '22023', message = 'Si el consumidor es menor de edad, completa el nombre y el documento del padre, madre o representante.';
  end if;
  if not v_es_menor then
    v_nombre_rep := null;
    v_documento_rep := null;
  end if;
  if not v_acepta then
    raise exception using errcode = '22023', message = 'Debes aceptar la política de privacidad para registrar tu reclamo.';
  end if;

  -- Largos
  if length(v_nombre) > 200 or length(v_tipo_documento) > 200 or length(v_documento) > 200
     or length(v_telefono) > 200 or length(v_correo) > 200
     or length(coalesce(v_nombre_rep, '')) > 200 or length(coalesce(v_documento_rep, '')) > 200 then
    raise exception using errcode = '22023', message = 'Alguno de los datos personales es demasiado largo (máximo 200 caracteres).';
  end if;
  if length(v_domicilio) > 300 then
    raise exception using errcode = '22023', message = 'El domicilio es demasiado largo (máximo 300 caracteres).';
  end if;
  if length(v_descripcion) > 2000 then
    raise exception using errcode = '22023', message = 'La descripción del producto o servicio es demasiado larga (máximo 2000 caracteres).';
  end if;
  if length(v_detalle) > 5000 then
    raise exception using errcode = '22023', message = 'El detalle es demasiado largo (máximo 5000 caracteres).';
  end if;
  if length(v_pedido) > 5000 then
    raise exception using errcode = '22023', message = 'El pedido es demasiado largo (máximo 5000 caracteres).';
  end if;

  -- Correo con formato básico
  if v_correo !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception using errcode = '22023', message = 'El correo electrónico no parece válido. Revísalo.';
  end if;

  -- Monto opcional, no negativo
  if nullif(btrim(coalesce(datos->>'monto', '')), '') is not null then
    begin
      v_monto := (datos->>'monto')::numeric(12,2);
    exception when others then
      raise exception using errcode = '22023', message = 'El monto reclamado no es un número válido.';
    end;
    if v_monto < 0 then
      raise exception using errcode = '22023', message = 'El monto reclamado no puede ser negativo.';
    end if;
  end if;

  -- Freno simple contra abuso: máximo 5 por documento en la última hora
  select count(*) into v_recientes
  from public.libro_reclamaciones r
  where r.documento = v_documento and r.creado_en > now() - interval '1 hour';
  if v_recientes >= 5 then
    raise exception using errcode = '22023',
      message = 'Ya registraste varios reclamos con este documento en la última hora. Espera un rato o escríbenos por WhatsApp o correo.';
  end if;

  v_numero := 'TPE-' || to_char(now() at time zone 'America/Lima', 'YYYY') || '-'
              || lpad(nextval('public.libro_reclamaciones_numero_seq')::text, 6, '0');

  insert into public.libro_reclamaciones as lr (
    numero, nombre, tipo_documento, documento, domicilio, telefono, correo, es_menor,
    nombre_representante, documento_representante, tipo_bien, monto, descripcion_bien,
    tipo_reclamo, detalle, pedido, acepta_privacidad
  ) values (
    v_numero, v_nombre, v_tipo_documento, v_documento, v_domicilio, v_telefono, v_correo, v_es_menor,
    v_nombre_rep, v_documento_rep, v_tipo_bien, v_monto, v_descripcion,
    v_tipo_reclamo, v_detalle, v_pedido, v_acepta
  )
  returning lr.creado_en into v_creado;

  return query select v_numero, v_creado;
end;
$$;

revoke all on function public.registrar_reclamo(jsonb) from public;
grant execute on function public.registrar_reclamo(jsonb) to anon;

-- ---------------------------------------------------------------------
-- Aviso semanal para que el plan gratis no se pause por inactividad
-- ---------------------------------------------------------------------
create or replace function public.ping()
returns text
language sql
stable
as $$ select 'ok' $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
