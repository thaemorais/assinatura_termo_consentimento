# Termo de Consentimento - Pesquisa Infantil

Uma aplicação React responsiva para coleta de termo de consentimento com assinatura digital para pesquisas sobre desenvolvimento infantil.

## 📱 Funcionalidades

- ✅ **Interface responsiva** otimizada para dispositivos móveis
- ✅ **Termo de consentimento completo** com informações detalhadas sobre a pesquisa
- ✅ **Coleta de dados** do responsável e da criança
- ✅ **Assinatura digital** com Signature Pad
- ✅ **Geração de PDF** com termo assinado
- ✅ **Validação de campos** obrigatórios
- ✅ **Design mobile-first** com boa usabilidade em celulares

## 🔬 Instrumentos de Pesquisa Incluídos

O termo faz referência aos seguintes instrumentos de avaliação:

- **Questionário Sociodemográfico**: Informações básicas sobre família e contexto social
- **CRAFFT**: Rastreamento de uso de substâncias em adolescentes
- **PHQ-9**: Avaliação de sintomas depressivos
- **SNAP-IV**: Avaliação de sintomas de TDAH
- **PSC-17**: Rastreamento de problemas psicossociais

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Execute o projeto:**
   ```bash
   npm start
   ```

3. **Acesse no navegador:**
   ```
   http://localhost:3000
   ```

### Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

## 📦 Dependências Principais

- **React 18**: Framework principal
- **react-signature-canvas**: Captura de assinatura digital
- **jsPDF**: Geração de documentos PDF
- **html2canvas**: Conversão HTML para imagem

## 📱 Uso da Aplicação

1. **Leia o termo**: Revise todas as informações sobre a pesquisa
2. **Preencha os dados**: Insira informações do responsável e da criança
3. **Assine digitalmente**: Use o dedo ou mouse para assinar no campo
4. **Gere o PDF**: Baixe o documento oficial assinado

## 🎨 Design Responsivo

A aplicação foi desenvolvida com abordagem mobile-first:

- **Telas pequenas (≤480px)**: Layout otimizado para smartphones
- **Telas médias (≤768px)**: Adaptação para tablets
- **Telas grandes (>768px)**: Visualização desktop

## 🔒 Segurança e Privacidade

- Dados processados localmente no navegador
- Nenhuma informação enviada para servidores externos
- PDF gerado no cliente (browser)
- Código aberto e auditável

## 📄 Estrutura do Projeto

```
src/
├── App.js          # Componente principal
├── index.js        # Ponto de entrada
├── index.css       # Estilos globais
public/
├── index.html      # Template HTML
package.json        # Dependências e scripts
```

## 🛠️ Personalização

Para adaptar o termo para sua pesquisa:

1. **Modifique o conteúdo** em `src/App.js`
2. **Ajuste os estilos** em `src/index.css`
3. **Adicione/remova campos** conforme necessário
4. **Personalize o PDF** na função `gerarPDF()`

## 📞 Suporte

Este projeto foi criado para facilitar a coleta de termos de consentimento em pesquisas acadêmicas sobre desenvolvimento infantil. Para dúvidas ou sugestões, consulte a documentação do código.

---

**Nota**: Este termo segue as diretrizes éticas para pesquisa com menores e deve ser adaptado conforme os requisitos específicos do seu comitê de ética em pesquisa.