import { createApp } from "vue";
import { createPinia } from "pinia";
import { ElLoading } from "element-plus";
import "element-plus/theme-chalk/dark/css-vars.css";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ElLoading);

app.mount("#app");
