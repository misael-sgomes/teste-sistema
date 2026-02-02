# 🏥 Clinic Assistant Pro - Sistema Completo de Gestão de Clínicas

Sistema moderno e completo para gerenciamento de clínicas médicas, com cadastro de pacientes, agendamentos, documentos e muito mais.

## ✨ Funcionalidades

### ✅ Implementadas

- **Gestão de Pacientes**
  - Cadastro completo (dados pessoais, endereço, contatos)
  - Busca e filtros
  - Histórico médico
  - Alergias e observações
  - Soft delete (exclusão segura)

- **Agendamentos**
  - Criação de consultas
  - Validação de conflitos de horário
  - Status (pendente, confirmado, cancelado, concluído, faltou)
  - Filtros por data e status
  - Associação com pacientes e serviços

- **Serviços**
  - Cadastro de serviços oferecidos
  - Duração e preço
  - Ativação/desativação

- **Documentos**
  - Upload para Supabase Storage
  - Categorização (exames, prescrições, imagens, etc.)
  - Download e visualização
  - Associação com pacientes

- **Dashboard**
  - Estatísticas em tempo real
  - Agendamentos do dia
  - Ações rápidas

## 🛠️ Tecnologias

- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- TanStack Query (React Query)
- Supabase (Backend + Database + Storage)
- React Hook Form + Zod
- date-fns

## 🚀 Instalação Rápida

```bash
# 1. Clone e instale
git clone <seu-repo>
cd clinic-assistant-improved
npm install

# 2. Configure .env
cp .env.example .env
# Edite com suas credenciais do Supabase

# 3. Execute migrations no Supabase Dashboard
# (copie supabase/migrations/001_initial_schema.sql)

# 4. Inicie
npm run dev
```

Veja documentação completa no arquivo para mais detalhes.

## 📝 Melhorias Implementadas

Veja `IMPROVEMENTS.md` para lista completa de correções e melhorias.

## 📄 Licença

MIT License
