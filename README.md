# Prumo
**Prumo** é uma plataforma de gestão empresarial desenvolvida para centralizar e optimizar operações internas. Permite gerir equipas, stock, tarefas, actividades e eventos, oferecendo ainda a possibilidade de adicionar e administrar múltiplas empresas numa única plataforma, garantindo maior organização, controlo e eficiência na gestão do negócio.

# Como rodar o projecto
**Instalar as dependências**
1. Acessa `/backend`
    - Executa: **npm install**
    
2. Acessa `/frontend`
    - Executa: **npm install**
    
**Importar o dump do Banco de Dados**
- Arquivo `.sql` em `/backend/database/prumo.sql`

**Configurar as variáveis de ambiente**
1. Acessa `/backend`
2. Cria uma cópia do arquivo `.env.example`
3. Renomeia para `.env`
4. Preenche as variáveis de ambiente com as tuas configurações locais
5. Valores padrão:
   - **DBNAME**= `prumo`
   - **ADMIN_STATUS**= `active`
   - **ADMIN_TYPE**= `super_admin`

**Executar os Seeders**
- No terminal, executa `node db:seed`
