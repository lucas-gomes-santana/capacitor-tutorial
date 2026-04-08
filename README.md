# Capacitor Tutorial

Este projeto consiste em um projeto web gerado com React que posteriormente foi transformado em aplicação mobile android usando Capacitor.

O Capacitor é um ambiente de execução nativo multiplataforma que facilita a criação de aplicativos móveis de alto desempenho que funcionam nativamente em iOS, Android e outras plataformas, utilizando ferramentas web modernas(React, Angular, Vue, etc). O Capacitor cria aplicativos nativos da web, oferecendo uma abordagem moderna de contêiner nativo para equipes que desejam priorizar a web no desenvolvimento, sem abrir mão do acesso completo aos SDKs nativos quando necessário.

---

## Instalar Dependências

É necessário instalar dependências extras em um projeto web para convertê-lo para mobile:

1. Adicionar dependências:

```bash
npm install @capacitor/core
npm install -D @capacitor/cli
```

2. Inicializar o capacitor:

```bash
npx cap init
```

3. Adicionar plataformas:

```bash
# Instalar e adicionar Android
npm install @capacitor/android
npx cap add android

# Instalar e adicionar Ios
npm install @capacitor/ios
npx cap open ios
```

4. Fazer build e sincronização toda vez que realizar mudanças no código web:

```bash
npm run build
npx cap sync android # ou ios
```

5. Abrir o container na IDE nativa:

```bash
npx cap open android # Abre a pasta android no Android Studio
npx cap open ios # Abre a pasta ios no Xcode
```

---

Para gerar um projeto já com o Capacitor instalado. Usar a extensão WebNative do VsCode ou usar o comando:

```bash
npm init @capacitor/app@latest
```

---
