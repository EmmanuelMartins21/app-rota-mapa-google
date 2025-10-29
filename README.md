# App Rota Mapa Google

## 🗺️ Descrição

O **App Rota Mapa Google** é um aplicativo desenvolvido com **React Native** e **Expo** que demonstra o uso combinado de **OpenStreetMap (OSM)** e **Google Maps**, **sem utilizar nenhuma API paga**.  
O objetivo é explorar recursos de geolocalização, marcação de pontos e traçado de rotas de forma gratuita e didática.

---

## 🚀 Funcionalidades

- 📍 Exibe a **localização atual do usuário**.
- 🏙️ Mostra **pontos turísticos e cidades** de Minas Gerais no mapa.
- 💬 Ao tocar em um marcador, é exibido um **popup interativo** com botão de navegação.
- 🧭 Ao clicar, o app abre o **Google Maps dentro do próprio aplicativo** usando **WebView**, traçando a rota até o destino.
- 🌍 Usa o **OpenStreetMap (OSM)** como camada de mapa sem necessidade de chave de API.

---

## 🧩 Tecnologias Utilizadas

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [react-native-maps](https://github.com/react-native-maps/react-native-maps)
- [expo-location](https://docs.expo.dev/versions/latest/sdk/location/)
- [react-native-webview](https://github.com/react-native-webview/react-native-webview)
- [OpenStreetMap](https://www.openstreetmap.org/)

---

## 📱 Estrutura Básica do Projeto

```
app-rota-mapa-google/
├── assets/
│   ├── images/
│   └── screenshots/
├── App.tsx
├── components/
│   └── MapScreen.tsx
├── package.json
└── app.json
```

---

## 🧠 Observações Importantes

- O app **não requer chaves de API**.
- O **OpenStreetMap** é utilizado como mapa base, seguindo a política de uso público.
- A navegação ocorre **internamente via WebView**, sem redirecionar o usuário para fora do app.
- Compatível com **Android e iOS**.
- A barra de status permanece **visível**, mantendo o layout natural do sistema.

---


## 🧑‍💻 Autor

**Emmanuel Martins**  
Desenvolvedor focado em soluções mobile. 
📧 Contato: [emmanuelbento6@gmail.com]
