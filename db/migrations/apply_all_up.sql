-- Script único para aplicar todas as migrations .up.sql em ordem.
-- Execute dentro do psql conectado ao banco `meu_banco`:
-- \i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/apply_all_up.sql'

\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000001_create_login_table.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000002_create_cadastro_table.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000003_create_token_table.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000004_create_produtos_table.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000005_create_activation_code_table.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000006_create_table_sales.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000007_add_imagem_url_to_produto.up.sql'
\i 'C:/Users/luizi/Downloads/ADS20254B-homolog/db/migrations/000008_create_admin_table.up.sql'

-- Fim