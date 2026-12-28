# Prumo
**Prumo** é uma plataforma de gestão empresarial desenvolvida para centralizar e optimizar operações internas. Permite gerir equipas, stock, tarefas, actividades e eventos, oferecendo ainda a possibilidade de adicionar e administrar múltiplas empresas numa única plataforma, garantindo maior organização, controlo e eficiência na gestão do negócio.

# Como rodar o projecto
**Clone o projecto**
**Instale as dependências**
1. Acessa `/backend`
    - Executa: **npm install**
    
2. Acessa `/frontend`
    - Executa: **npm install**
    
**Crie o Banco de Dados**
- Arquivo `script.txt` em `/backend/database`

**Configurar as variáveis de ambiente**
1. Acesse `/backend`
2. Crie uma cópia do arquivo `.env.example`
3. Renomeie para `.env`
4. Preencha as variáveis de ambiente com as suas configurações locais
5. Defina uma password para o admin

**Executar os Seeders**
- No terminal, executa `node db:seed`

**Rode o Back-end**
1. No terminal, acesse a pasta `/backend`
2. Execute **npm run dev**

**Rode o Front-end**
1. No terminal, acesse a pasta `/frontend`
2. Execute **npm run dev**
3. Acesse a url