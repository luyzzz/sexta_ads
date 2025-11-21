-- Seed do usuário Admin (inserir/atualizar)
-- Email: paulatejano@gmail.com
-- Senha: teste1900

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM admin WHERE email = 'paulatejano@gmail.com'
    ) THEN
        INSERT INTO admin (cnpj, name, email, password)
        VALUES ('00000000000000', 'Admin', 'paulatejano@gmail.com', 'teste1900');
    ELSE
        UPDATE admin
        SET cnpj = '00000000000000',
            name = 'Admin',
            password = 'teste1900'
        WHERE email = 'paulatejano@gmail.com';
    END IF;
END
$$;

-- Confirma o registro
TABLE admin;