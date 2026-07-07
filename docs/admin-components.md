# Componentes Administrativos

## Objetivo

Esta base reutilizavel foi criada para suportar modulos futuros como efetivo, investigacoes, academia, documentos, recrutamento, relatorios e configuracoes.

## Como utilizar

- Use `layout/AdminPageHeader` para cabecalhos de paginas administrativas.
- Use `layout/AdminSection` para separar blocos funcionais.
- Use `layout/AdminToolbar` para pesquisa, filtros, ordenacao e acoes.
- Use `tables/DataTable` com `getRowId` e colunas dinamicas para listagens genericas.
- Use `forms/DynamicForm` com configuracao vinda do banco para formularios flexiveis.
- Use `filters/FilterBuilder` para filtros dinamicos.
- Use `upload/FileUploader` para preparar anexos e integra-los depois ao Supabase Storage.
- Use `timeline/AuditLogComponent` para historico e auditoria.
- Use `permissions/PermissionGate` apenas para controle visual. A seguranca real deve estar no backend.

## Permissoes

- As permissoes visuais sao lidas do estado global administrativo.
- O controle de acesso real deve continuar em guards de rota e backend.

## Novos modulos

1. Crie os tipos e services do modulo.
2. Monte a pagina usando `AdminPageHeader`, `AdminToolbar`, `AdminSection` e `DataTable`.
3. Reaproveite `DynamicForm` quando os campos vierem do banco.
4. Centralize a logica de mock ou Supabase em services.
5. Adicione `PermissionGate` apenas como refinamento visual.
