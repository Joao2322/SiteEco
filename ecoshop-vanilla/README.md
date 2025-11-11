# EcoShop - E-commerce Sustentável para ODS 12

## 📋 Descrição do Projeto

EcoShop é uma plataforma de e-commerce sustentável desenvolvida em **HTML, CSS e JavaScript puro** com o objetivo de promover o **ODS 12 - Consumo e Produção Responsáveis** da Organização das Nações Unidas.

A plataforma oferece:
- ✅ Catálogo de produtos sustentáveis
- ✅ Calculadora interativa de pegada ecológica (Formulário Multi-Step)
- ✅ Dashboard de resultados com recomendações personalizadas
- ✅ Informações educativas sobre sustentabilidade
- ✅ Interface responsiva e intuitiva

## 🎨 Paleta de Cores

A paleta foi cuidadosamente selecionada para evocar sustentabilidade e confiança:

| Cor | Hex | Uso |
|-----|-----|-----|
| Verde Principal | #4CAF50 | Botões, links, elementos principais |
| Verde Secundário | #8BC34A | Destaques e acentos |
| Azul | #2196F3 | Informações, links alternativos |
| Fundo Claro | #F5F5F5 | Fundos de seções |
| Texto Escuro | #333333 | Conteúdo principal |

## 📁 Estrutura do Projeto

```
ecoshop-vanilla/
├── index.html              # Página inicial (Home)
├── produtos.html           # Catálogo de produtos
├── sobre.html              # Informações sobre ODS 12
├── calculadora.html        # Formulário multi-step (wizard)
├── resultados.html         # Dashboard de resultados
├── css/
│   ├── style.css           # Estilos globais
│   ├── calculadora.css     # Estilos do wizard
│   ├── produtos.css        # Estilos da página de produtos
│   ├── sobre.css           # Estilos da página sobre
│   └── resultados.css      # Estilos da página de resultados
├── js/
│   ├── main.js             # JavaScript principal
│   └── resultados.js       # Funcionalidades da página de resultados
└── README.md               # Este arquivo
```

## 🖥️ Páginas do Projeto

### 1. **Home (index.html)**
- Hero section com apresentação
- Seção de benefícios
- **Seção de depoimentos de usuários** (para credibilidade)
- Destaque do ODS 12
- Call-to-action

### 2. **Produtos (produtos.html)**
- Catálogo com 9 produtos sustentáveis
- Filtros por categoria
- Informações de pegada ecológica por produto
- Carrinho de compras (funcionalidade básica)

### 3. **Sobre (sobre.html)**
- Informações sobre a missão da EcoShop
- Detalhes sobre ODS 12 e seus objetivos
- Explicação de pegada ecológica
- Dicas para reduzir impacto ambiental

### 4. **Calculadora (calculadora.html)** ⭐
**Formulário Multi-Step com 5 Etapas:**
1. **Informações Pessoais** - Nome, email, idade, país, pessoas na casa
2. **Hábitos de Consumo** - Compras online, tipos de produtos, devoluções
3. **Transporte** - Meio de transporte, km semanais, viagens aéreas
4. **Energia e Resíduos** - Consumo energético, lixo gerado, reciclagem
5. **Resumo** - Revisão e cálculo automático

### 5. **Resultados (resultados.html)**
- Exibição da pegada ecológica anual
- Comparação com média e metas
- Breakdown por categoria
- Recomendações personalizadas por prioridade
- Metas de redução
- Download de relatório

## 🎯 Funcionalidades Principais

### Formulário Multi-Step (Wizard)
- ✅ Validação de campos obrigatórios
- ✅ Barra de progresso visual
- ✅ Navegação entre etapas
- ✅ Cálculo automático de pegada ecológica
- ✅ Armazenamento de dados em sessionStorage

### Cálculo de Pegada Ecológica
O cálculo é baseado em:
- **Transporte** (0-3 ton): Tipo de transporte principal
- **Energia** (0-2 ton): Consumo mensal em kWh
- **Consumo** (0-1 ton): Número de compras online
- **Resíduos** (0-0.5 ton): Lixo gerado por semana

### Filtro de Produtos
- Filtro dinâmico por categoria
- Animações suaves
- Exibição de informações de sustentabilidade

### Carrinho de Compras
- Adicionar produtos
- Armazenamento em localStorage
- Persistência de dados

## 🚀 Como Usar

### 1. Abrir o Projeto
Simplesmente abra o arquivo `index.html` em um navegador web moderno.

```bash
# Opção 1: Abrir diretamente
open index.html

# Opção 2: Usar um servidor local (recomendado)
python -m http.server 8000
# ou
npx http-server
```

### 2. Navegar pelo Site
- **Home**: Conheça a plataforma e seus benefícios
- **Produtos**: Explore produtos sustentáveis
- **Sobre**: Aprenda sobre ODS 12 e sustentabilidade
- **Calculadora**: Calcule sua pegada ecológica
- **Resultados**: Veja suas recomendações personalizadas

### 3. Usar a Calculadora
1. Preencha as 5 etapas do formulário
2. Clique em "Próximo" para avançar
3. Na última etapa, clique em "Calcular Pegada"
4. Veja seus resultados e recomendações

## 💻 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos responsivos com Grid e Flexbox
- **JavaScript Vanilla** - Funcionalidades interativas
- **LocalStorage/SessionStorage** - Persistência de dados

## 📱 Responsividade

O projeto é totalmente responsivo para:
- 📱 Dispositivos móveis (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1200px+)

## 🎓 Educação e Sustentabilidade

O projeto inclui informações educativas sobre:
- Objetivos do ODS 12
- Conceito de pegada ecológica
- Estratégias de consumo responsável
- Impacto ambiental de diferentes atividades
- Metas de redução realistas

## 📊 Dados Utilizados

Os dados de pegada ecológica são baseados em:
- Estimativas de emissões de carbono por atividade
- Padrões de consumo médio
- Impacto ambiental de diferentes transportes
- Consumo energético típico

## 🔒 Privacidade e Dados

- Os dados do formulário são armazenados apenas em sessionStorage
- Nenhum dado é enviado para servidores externos
- Os dados são limpos ao fechar a aba/navegador
- Relatórios podem ser baixados localmente

## 🎨 Customização

### Alterar Cores
Edite as variáveis CSS em `css/style.css`:

```css
:root {
    --primary-green: #4CAF50;
    --secondary-green: #8BC34A;
    --primary-blue: #2196F3;
    /* ... */
}
```

### Adicionar Produtos
Edite `produtos.html` e adicione novos cards:

```html
<div class="product-card" data-category="categoria">
    <div class="product-image">🌱</div>
    <h3>Nome do Produto</h3>
    <p class="product-description">Descrição</p>
    <!-- ... -->
</div>
```

### Modificar Cálculo de Pegada
Edite a função `calculateFootprint()` em `js/main.js`

## 📈 Métricas de Sustentabilidade

O projeto rastreia:
- Pegada de carbono anual
- Distribuição por categoria
- Comparação com médias
- Potencial de redução
- Metas progressivas

## 🤝 Contribuindo

Para melhorar o projeto:
1. Adicione novos produtos sustentáveis
2. Melhore o cálculo de pegada ecológica
3. Expanda as recomendações personalizadas
4. Traduza para outros idiomas
5. Melhore a acessibilidade

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e de sustentabilidade.

## 🌍 Sobre ODS 12

O **Objetivo de Desenvolvimento Sustentável 12** (ODS 12) visa:
- Reduzir pela metade o desperdício de alimentos
- Aumentar reciclagem e reuso
- Reduzir liberação de poluentes
- Incentivar produção sustentável
- Promover educação ambiental

Saiba mais em: [https://brasil.un.org/pt-br/sdgs/12](https://brasil.un.org/pt-br/sdgs/12)

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, entre em contato ou abra uma issue.

---

**EcoShop** - Consumo Responsável para um Planeta Melhor 🌱
