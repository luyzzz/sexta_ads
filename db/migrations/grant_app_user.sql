-- Concede permissões ao usuário da aplicação (do .env: DB_USER=paulaentringer)

GRANT CONNECT ON DATABASE meu_banco TO paulaentringer;

GRANT USAGE ON SCHEMA public TO paulaentringer;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO paulaentringer;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO paulaentringer;

-- Permissões padrão para futuras tabelas/seqüências
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO paulaentringer;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO paulaentringer;

-- Opcional: transferir ownership apenas da tabela admin (se preferir)
-- ALTER TABLE admin OWNER TO paulaentringer;