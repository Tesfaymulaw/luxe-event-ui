-- Fix "Database error saving new user" by adding SET search_path = public
-- to the handle_new_user trigger function. Without this, the function cannot
-- resolve the user_role enum type or public schema tables when fired from
-- the auth schema context.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_role user_role;
  v_full_name text;
BEGIN
  -- Safely extract role from metadata, defaulting to 'attendee'
  BEGIN
    v_role := COALESCE(
      (NEW.raw_user_meta_data->>'role')::user_role,
      'attendee'::user_role
    );
  EXCEPTION WHEN OTHERS THEN
    v_role := 'attendee'::user_role;
  END;

  -- Safely extract full_name from metadata
  v_full_name := NEW.raw_user_meta_data->>'full_name';

  -- Insert into users table with role from metadata
  INSERT INTO public.users (id, role)
  VALUES (NEW.id, v_role)
  ON CONFLICT (id) DO UPDATE
  SET role = EXCLUDED.role;

  -- Insert into profile with full_name from metadata
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, v_full_name)
  ON CONFLICT (id) DO UPDATE
  SET full_name = EXCLUDED.full_name;

  RETURN NEW;
END;
$function$;

-- Ensure the trigger exists (drop and recreate to be safe)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
