# 💰 Aplicativo de Controle Financeiro

Um aplicativo web moderno e intuitivo para gerenciar suas finanças pessoais, criado com React e Recharts.

## ✨ Funcionalidades

- 📊 **Dashboard Interativo**: Visualize suas finanças com gráficos bonitos e informativos
- 💵 **Gestão de Receitas**: Adicione e acompanhe todas as suas fontes de renda
- 💸 **Controle de Despesas**: Registre e monitore seus gastos mensais
- 📈 **Investimentos**: Acompanhe seus investimentos mensais
- 📅 **Visão Mensal e Anual**: Alterne entre meses e veja o resumo anual
- 💾 **Persistência de Dados**: Seus dados são salvos automaticamente no navegador
- 🎨 **Interface Moderna**: Design responsivo e agradável

## 🚀 Como Usar no GitHub

### Opção 1: Upload Direto

1. **Extraia o arquivo ZIP** que você recebeu
2. **Acesse o GitHub** e crie um novo repositório:
   - Clique em "New repository"
   - Dê um nome (ex: `controle-financeiro`)
   - Escolha público ou privado
   - **NÃO** inicialize com README
3. **No seu computador**, abra o terminal na pasta extraída e execute:

```bash
git init
git add .
git commit -m "Primeiro commit: Aplicativo de Controle Financeiro"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

### Opção 2: Arrastar e Soltar (Mais Fácil)

1. **Extraia o arquivo ZIP**
2. **Crie um novo repositório no GitHub** (como acima)
3. **Arraste os arquivos** direto para a interface web do GitHub
4. Clique em "Commit changes"

## 💻 Instalação e Execução Local

1. **Clone o repositório:**
```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Execute o aplicativo:**
```bash
npm run dev
```

4. **Abra no navegador:**
```
http://localhost:5173
```

## 📦 Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## 🛠️ Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool rápido e moderno
- **Recharts** - Biblioteca de gráficos para React
- **Lucide React** - Ícones modernos
- **LocalStorage** - Armazenamento local de dados

## 📱 Recursos

### Dashboard Principal
- Cards com totais de receitas, despesas, investimentos e saldo
- Gráfico de barras com visão anual
- Gráfico de pizza com distribuição mensal
- Gráfico de linha mostrando evolução do saldo

### Adicionar Transações
- Modais simples para adicionar receitas, despesas e investimentos
- Campos para descrição, valor e categoria
- Dados salvos automaticamente

### Seletor de Mês
- Navegue facilmente entre os meses do ano
- Visualize dados específicos de cada período

## 🎯 Como Usar o Aplicativo

1. **Selecione o mês** no canto superior direito
2. **Adicione receitas** clicando no botão "Adicionar Receita"
3. **Registre despesas** usando o botão "Adicionar Despesa"
4. **Acompanhe investimentos** com o botão "Adicionar Investimento"
5. **Visualize os gráficos** que são atualizados automaticamente
6. **Veja o resumo anual** na parte inferior da página

## 📝 Estrutura do Projeto

```
controle-financeiro/
├── src/
│   ├── App.jsx          # Componente principal
│   ├── App.css          # Estilos do aplicativo
│   ├── main.jsx         # Ponto de entrada
│   └── index.css        # Estilos globais
├── public/              # Arquivos estáticos
├── index.html           # HTML principal
├── package.json         # Dependências
└── README.md           # Este arquivo
```

## 🔒 Privacidade

Todos os seus dados financeiros são armazenados **localmente no seu navegador**. Nenhuma informação é enviada para servidores externos. Seus dados permanecem 100% privados.

## 🤝 Contribuindo

Sinta-se à vontade para contribuir com melhorias:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🆘 Suporte

Se encontrar problemas ou tiver sugestões, abra uma issue no GitHub!

---

**Desenvolvido com ❤️ para ajudar você a ter mais controle sobre suas finanças**
