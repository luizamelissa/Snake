export interface Phase {
  id: number
  title: string
  description: string
  icon: string
  topics: Topic[]
  locked: boolean
}

export interface Topic {
  id: string
  title: string
  content: string
  examples: CodeExample[]
  exercises?: Exercise[] // New: simple exercise list
}

export interface CodeExample {
  code: string
  explanation: string
}

export interface Exercise {
  title: string
  description: string
}

export const phases: Phase[] = [
  {
    id: 1,
    title: "Variáveis, Expressões e Declarações",
    description: "Fundamentos da programação: aprenda a armazenar e manipular dados",
    icon: "📦",
    locked: false,
    topics: [
      {
        id: "variables-intro",
        title: "O que são Variáveis?",
        content: `Imagine que você tem várias caixas na sua casa, e em cada caixa você guarda algo diferente: uma caixa para guardar livros, outra para guardar roupas, outra para guardar brinquedos. As variáveis em programação funcionam exatamente assim!

Uma variável é como uma "caixa" que guarda informações na memória do computador. Você dá um nome para essa caixa (o nome da variável) e coloca algo dentro dela (o valor).

Em Python, criar uma variável é super simples: você só precisa escolher um nome e usar o sinal de igual (=) para colocar um valor dentro dela. Python é inteligente e descobre automaticamente que tipo de informação você está guardando!

Por exemplo:
- Se você guardar "Maria", Python sabe que é um texto (string)
- Se você guardar 25, Python sabe que é um número inteiro (int)
- Se você guardar 1.75, Python sabe que é um número decimal (float)
- Se você guardar True ou False, Python sabe que é um valor lógico (boolean)`,
        examples: [
          {
            code: `# Criando diferentes tipos de variáveis
nome = "Maria"           # Texto (string)
idade = 25               # Número inteiro (int)
altura = 1.65            # Número decimal (float)
estudante = True         # Verdadeiro ou Falso (boolean)

# Exibindo os valores
print("Nome:", nome)
print("Idade:", idade)
print("Altura:", altura)
print("É estudante?", estudante)

# Python mostra o tipo automaticamente
print(type(nome))        # <class 'str'>
print(type(idade))       # <class 'int'>`,
            explanation:
              "Veja como é fácil! Você só precisa escrever o nome da variável, o sinal de igual, e o valor. Python cuida do resto! A função type() mostra qual é o tipo da variável.",
          },
          {
            code: `# Variáveis podem mudar de valor
pontos = 0
print("Pontos iniciais:", pontos)

# Ganhei 10 pontos!
pontos = 10
print("Pontos agora:", pontos)

# Ganhei mais 5 pontos!
pontos = pontos + 5
print("Pontos finais:", pontos)

# Forma mais curta de adicionar
pontos += 3  # Mesmo que: pontos = pontos + 3
print("Pontos com bônus:", pontos)`,
            explanation:
              "As variáveis são chamadas de 'variáveis' porque podem VARIAR! Você pode mudar o valor delas quantas vezes quiser. O operador += é um atalho para adicionar um valor à variável.",
          },
          {
            code: `# Regras para nomes de variáveis
nome_completo = "João Silva"     # ✓ Pode usar letras e _
idade_usuario = 30               # ✓ Pode usar números (mas não no início)
_privado = "secreto"             # ✓ Pode começar com _

# ERRADO - não faça isso:
# 2nome = "erro"                 # ✗ Não pode começar com número
# nome-completo = "erro"         # ✗ Não pode usar hífen
# nome completo = "erro"         # ✗ Não pode ter espaço

# Dica: use nomes descritivos!
x = 25                           # Ruim - o que é x?
idade_do_usuario = 25            # Bom - fica claro o que é!`,
            explanation:
              "Escolha nomes que façam sentido! Use letras minúsculas e underline (_) para separar palavras. Evite nomes genéricos como 'x' ou 'a' - use nomes que expliquem o que a variável guarda.",
          },
        ],
        exercises: [
          {
            title: "Crie seu Perfil",
            description: `Crie variáveis para armazenar:
- Seu nome completo
- Sua idade
- Sua altura em metros
- Se você é estudante (True ou False)

Depois, use print() para exibir todas essas informações de forma organizada.`,
          },
          {
            title: "Troca de Valores",
            description: `Crie duas variáveis: a = 10 e b = 20
Depois, troque os valores entre elas (a deve ficar com 20 e b com 10).
Dica: você vai precisar de uma terceira variável temporária!`,
          },
          {
            title: "Calculadora de IMC",
            description: `Crie variáveis para peso (em kg) e altura (em metros).
Calcule o IMC usando a fórmula: IMC = peso / (altura * altura)
Exiba o resultado com uma mensagem clara.`,
          },
          {
            title: "Conversor de Temperatura",
            description: `Crie uma variável com uma temperatura em Celsius.
Converta para Fahrenheit usando: F = (C * 9/5) + 32
Exiba ambas as temperaturas com mensagens descritivas.`,
          },
          {
            title: "Calculadora de Idade em Dias",
            description: `Crie uma variável com sua idade em anos.
Calcule e exiba:
- Quantos dias você já viveu (aproximadamente)
- Quantas horas você já viveu
- Quantos minutos você já viveu`,
          },
        ],
      },
      {
        id: "expressions",
        title: "Expressões e Operações",
        content: `Agora que você sabe guardar informações em variáveis, vamos aprender a FAZER COISAS com essas informações!

Uma expressão é qualquer combinação de valores, variáveis e operadores que Python pode calcular. Por exemplo:
- 2 + 3 é uma expressão (resultado: 5)
- idade * 2 é uma expressão
- nome + " Silva" é uma expressão

Python tem vários operadores matemáticos:
• + (adição): soma números ou junta textos
• - (subtração): subtrai números
• * (multiplicação): multiplica números ou repete textos
• / (divisão): divide e retorna decimal
• // (divisão inteira): divide e retorna só a parte inteira
• % (módulo): retorna o resto da divisão
• ** (potência): eleva um número a outro

Você também pode comparar valores:
• == (igual a): verifica se dois valores são iguais
• != (diferente de): verifica se são diferentes
• > (maior que), < (menor que)
• >= (maior ou igual), <= (menor ou igual)`,
        examples: [
          {
            code: `# Operações matemáticas básicas
a = 10
b = 3

print("Soma:", a + b)           # 13
print("Subtração:", a - b)      # 7
print("Multiplicação:", a * b)  # 30
print("Divisão:", a / b)        # 3.333...
print("Divisão inteira:", a // b)  # 3
print("Resto:", a % b)          # 1
print("Potência:", a ** b)      # 1000

# Ordem das operações (igual na matemática!)
resultado = 2 + 3 * 4  # Multiplicação primeiro!
print(resultado)       # 14 (não 20!)

resultado = (2 + 3) * 4  # Parênteses primeiro!
print(resultado)         # 20`,
            explanation:
              "Python segue a mesma ordem de operações da matemática: parênteses primeiro, depois potência, depois multiplicação/divisão, e por último soma/subtração. Use parênteses para deixar claro!",
          },
          {
            code: `# Operações com strings (textos)
primeiro_nome = "Maria"
sobrenome = "Silva"

# Concatenação (juntar textos)
nome_completo = primeiro_nome + " " + sobrenome
print(nome_completo)  # Maria Silva

# Repetição
risada = "ha" * 5
print(risada)  # hahahahaha

separador = "=" * 30
print(separador)  # ==============================

# F-strings: a melhor forma de juntar texto e variáveis!
idade = 25
mensagem = f"{primeiro_nome} tem {idade} anos"
print(mensagem)  # Maria tem 25 anos

# Pode fazer cálculos dentro de f-strings!
print(f"Daqui a 5 anos, {primeiro_nome} terá {idade + 5} anos")`,
            explanation:
              "F-strings (com f antes das aspas) são INCRÍVEIS! Você coloca variáveis e até cálculos dentro de {} e Python substitui pelos valores. É a forma mais moderna e legível!",
          },
          {
            code: `# Comparações retornam True ou False
idade = 18

print(idade == 18)    # True (é igual)
print(idade != 20)    # True (é diferente)
print(idade > 16)     # True (é maior)
print(idade < 21)     # True (é menor)
print(idade >= 18)    # True (maior ou igual)
print(idade <= 17)    # False (menor ou igual)

# Comparando strings
nome = "Maria"
print(nome == "Maria")    # True
print(nome == "maria")    # False (maiúsculas importam!)

# Operadores lógicos
idade = 20
tem_carteira = True

pode_dirigir = idade >= 18 and tem_carteira
print("Pode dirigir?", pode_dirigir)  # True

# 'and' = E (ambos precisam ser True)
# 'or' = OU (pelo menos um precisa ser True)
# 'not' = NÃO (inverte True/False)`,
            explanation:
              "Comparações são super úteis! Elas retornam True ou False, que você pode usar para tomar decisões no seu programa. Veremos mais sobre isso no próximo módulo!",
          },
        ],
        exercises: [
          {
            title: "Calculadora Simples",
            description: `Crie duas variáveis numéricas (num1 e num2).
Calcule e exiba:
- A soma dos dois números
- A subtração
- A multiplicação
- A divisão
- A divisão inteira
- O resto da divisão`,
          },
          {
            title: "Área e Perímetro",
            description: `Crie variáveis para a largura e altura de um retângulo.
Calcule e exiba:
- A área (largura * altura)
- O perímetro (2 * largura + 2 * altura)`,
          },
          {
            title: "Desconto na Loja",
            description: `Crie variáveis para o preço de um produto e a porcentagem de desconto.
Calcule:
- O valor do desconto
- O preço final após o desconto
Exiba tudo usando f-strings.`,
          },
          {
            title: "Verificador de Maioridade",
            description: `Crie uma variável com uma idade.
Use comparações para verificar e exibir:
- Se a pessoa é maior de idade (>= 18)
- Se a pessoa é menor de idade (< 18)
- Se a pessoa tem exatamente 18 anos`,
          },
          {
            title: "Jogo de Adivinhação",
            description: `Crie duas variáveis: numero_secreto = 42 e palpite = 30
Use comparações para verificar:
- Se o palpite é igual ao número secreto
- Se o palpite é maior que o número secreto
- Se o palpite é menor que o número secreto
Exiba mensagens apropriadas para cada caso.`,
          },
        ],
      },
      {
        id: 2,
        title: "Execução Condicional",
        description: "Aprenda a tomar decisões no código com if, elif e else",
        icon: "🔀",
        locked: true,
        topics: [],
      },
      {
        id: 3,
        title: "Funções",
        description: "Organize seu código em blocos reutilizáveis",
        icon: "⚙️",
        locked: true,
        topics: [],
      },
      {
        id: 4,
        title: "Iteração",
        description: "Repita ações com loops for e while",
        icon: "🔁",
        locked: true,
        topics: [],
      },
      {
        id: 5,
        title: "Strings",
        description: "Manipulação avançada de textos",
        icon: "📝",
        locked: true,
        topics: [],
      },
      {
        id: 6,
        title: "Arquivos",
        description: "Leia e escreva arquivos no computador",
        icon: "📁",
        locked: true,
        topics: [],
      },
      {
        id: 7,
        title: "Listas",
        description: "Armazene múltiplos valores em sequência",
        icon: "📋",
        locked: true,
        topics: [],
      },
      {
        id: 8,
        title: "Dicionários",
        description: "Organize dados com chave e valor",
        icon: "📚",
        locked: true,
        topics: [],
      },
      {
        id: 9,
        title: "Tuplas",
        description: "Sequências imutáveis de dados",
        icon: "🔒",
        locked: true,
        topics: [],
      },
      {
        id: 10,
        title: "Expressões Regulares",
        description: "Busque e manipule padrões em textos",
        icon: "🔍",
        locked: true,
        topics: [],
      },
      {
        id: 11,
        title: "Programas em Rede",
        description: "Conecte-se à internet e faça requisições",
        icon: "🌐",
        locked: true,
        topics: [],
      },
      {
        id: 12,
        title: "Usando Serviços da Web",
        description: "Trabalhe com APIs e serviços online",
        icon: "🔌",
        locked: true,
        topics: [],
      },
      {
        id: 13,
        title: "Programação Orientada a Objetos",
        description: "Crie classes e objetos",
        icon: "🎯",
        locked: true,
        topics: [],
      },
      {
        id: 14,
        title: "Usando Banco de Dados e SQL",
        description: "Armazene e consulte dados em bancos",
        icon: "💾",
        locked: true,
        topics: [],
      },
      {
        id: 15,
        title: "Visualização de Dados",
        description: "Crie gráficos e visualizações incríveis",
        icon: "📊",
        locked: true,
        topics: [],
      },
    ],
  },
]
