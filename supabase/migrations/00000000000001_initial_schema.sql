-- 1. Extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Perfis de utilizador
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tenants (Artistas)
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Membros do Tenant (e papéis)
CREATE TYPE tenant_role AS ENUM ('owner', 'manager');
CREATE TABLE tenant_members (
  tenant_id UUID REFERENCES tenants ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles ON DELETE CASCADE,
  role tenant_role DEFAULT 'owner',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (tenant_id, profile_id)
);

-- 5. Planos e Assinaturas (conforme DEC-OPEN-004)
CREATE TABLE plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price_aoa INTEGER NOT NULL,
  interval TEXT NOT NULL,
  limits JSONB NOT NULL,
  features JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants ON DELETE CASCADE,
  plan_id UUID REFERENCES plans(id),
  status TEXT NOT NULL,
  current_period_start TIMESTAMPTZ NOT NULL,
  current_period_end TIMESTAMPTZ NOT NULL,
  payment_provider TEXT,
  provider_subscription_id TEXT
);

-- 6. RLS (Row Level Security)
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_members ENABLE ROW LEVEL SECURITY;

-- Política: Utilizadores só vêem os seus tenants
CREATE POLICY "Utilizadores só vêem os seus tenants" ON tenants
  FOR SELECT USING (id IN (SELECT tenant_id FROM tenant_members WHERE profile_id = auth.uid()));

-- Política: Membros só vêem membros do seu tenant
CREATE POLICY "Membros só vêem membros do seu tenant" ON tenant_members
  FOR SELECT USING (tenant_id IN (SELECT tenant_id FROM tenant_members WHERE profile_id = auth.uid()));
