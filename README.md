# atvf-mw-dfer-it
Atividade Final do módulo "Modern Web" do curso Desenvolvimento Front-End com React da iTalents.

## Descrição
Este repositório contém a Atividade Final do módulo "Modern Web" do curso Desenvolvimento Front-End com React da iTalents. O objetivo foi integrar os conceitos de HTML5, CSS3 e JavaScript na construção de um mini-site interativo, aplicando estrutura semântica, organização visual, estilização, manipulação do DOM, consumo de API e boas práticas de desenvolvimento.

## Tecnologias
- HTML5
- CSS3
- JavaScript (vanilla)

## Estrutura do projeto
- `index.html` — Página inicial e produtos em oferta
- `product.html` — Página de detalhes do produto
- `cart.html` — Página de carrinho
- `login-register.html` — Página de login e cadastro
- `css/` — Arquivos de estilização (CSS)
- `js/` — Scripts (JavaScript)

## Como executar localmente
Basta abrir `index.html` no navegador. Para testar via servidor local (recomendado), você pode usar um servidor estático simples. Exemplos:

Com Python 3:
```bash
python -m http.server 8000
```
Abra http://localhost:8000 no navegador.

Ou use a extensão Live Server do VS Code para abrir o diretório como servidor local.

## APIs Utilizadas

- IBGE – API de Localidades
  Utilizada para listagem dinâmica dos estados brasileiros.
  Endpoint: https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome

- ViaCEP – API de Consulta de CEP
  Utilizada para preenchimento automático de endereço a partir do CEP informado pelo usuário.
  Endpoint base: https://viacep.com.br/ws/{cep}/json/

## Créditos
- As imagens utilizadas neste projeto são fornecidas pelo [Freepik](www.freepik.com).

## Demonstração
[https://tadeujeronimo.github.io/atvf-mw-dfer-it](https://tadeujeronimo.github.io/atvf-mw-dfer-it/)

## Contato
- Email: [tadeus.jeronimo@gmail.com](mailto:tadeus.jeronimo@gmail.com)

## Licença
[MIT](https://choosealicense.com/licenses/mit/)