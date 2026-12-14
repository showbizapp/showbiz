# Guia de Deploy no Supabase

Este guia explica como criar e configurar o projeto ShowBiz no Supabase Dashboard.

## Pré-requisitos

1. Conta no Supabase (https://supabase.com)
2. Projeto Angular ou Node.js instalado localmente

## Passo 1: Criar Projeto no Supabase

1. Acesse o [Supabase Dashboard](https://dashboard.supabase.com)
2. Clique em "New project"
3. Configure:
   - **Project name**: `showbiz` (ou nome personalizado)
   - **Database password**: Defina uma senha segura
   - **Region**: Selecione `Africa/Johannesburg` (mais próximo de Angola)
   - **License**: Supabase Free (ou pagína conforme necessidade)

## Passo 2: Configurar Variáveis de Ambiente

Após criar o projeto, copie as chaves da página "Settings > API":

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Crie o arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
# edit .env with your values
```

## Passo 3: Aplicar Schema de Banco de Dados

### Opção A: Via SQL Editor (Recomendado)

1. No Supabase Dashboard, vá para **SQL Editor**
2. Copie e cole o conteúdo de `supabase/consolidated-schema.sql`
3. Clique em "Run"

### Opção B: Via CLI

```bash
npx supabase db push
# ou
npx supabase db reset
```

## Passo 4: Configurar Storage Buckets

No **Storage > Buckets**, crie os buckets:

| Bucket | Público | Limite | Uso |
|--------|---------|--------|-----|
| `artist_profiles` | Sim | 2MB | Fotos de perfil |
| `artist_covers` | Sim | 5MB | Imagens de capa |
| `artist_gallery` | Não | 10MB | Galeria de imagens |
| `audio_samples` | Não | 50MB | Amostras de áudio |
| `video_previews` | Não | 100MB | Pré-visualizações de vídeo |
| `rider_documents` | Não | 10MB | Documentos de rider |

## Passo 5: Configurar Políticas de Storage

No **Storage > Policies**, adicione as políticas:

### artist_profiles
- **SELECT**: `bucket_id = 'artist_profiles'` (público)
- **INSERT**: `auth.role() = 'authenticated'`

### artist_covers
- **SELECT**: `bucket_id = 'artist_covers'` (público)
- **INSERT**: `auth.role() = 'authenticated'`

### Demais buckets
- **SELECT**: `auth.role() = 'authenticated'`
- **INSERT**: `auth.role() = 'authenticated'`

## Passo 6: Configurar Auth

Em **Authentication > Settings**:

1. **URL de redirecionamento**:
   ```
   http://localhost:3000
   ```

2. **Site URL**:
   ```
   http://localhost:3000
   ```

3. **Habilitar signup**: Sim (ou Não conforme necessidade)

## Passo 7: Executar Seed (Opcional)

Para popular dados iniciais:

```bash
# No SQL Editor, execute supabase/seed.sql
```

## Passo 8: Deploy da Aplicação

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build
npm run build

# Start
npm start
```

## Verificação

Após configurar, acesse:

1. **Dashboard**: http://localhost:3000/dashboard
2. **Onboarding**: http://localhost:3000/onboarding
3. **Supabase Studio**: http://localhost:54323 (se usando local)

## Troubleshooting

### Erro de conexão
- Verifique se as variáveis de ambiente estão corretas
- Teste a conexão no SQL Editor

### RLS bloqueando consultas
- Verifique as políticas RLS em **Authentication > Policies**
- Use `auth.uid()` para referenciar o usuário atual

### Storage não funciona
- Verifique os MIME types em **Storage > Settings**
- Confirme os limites de tamanho de arquivo

### Problemas de timezone
- O Supabase usa UTC
- Para Angola, use `AT TIME ZONE 'Africa/Luanda'`

## Próximos Passos

1. Configurar domínio customizado (opcional)
2. Habilitar HTTPS
3. Configurar backups automáticos
4. Configurar monitoramento