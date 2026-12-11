"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const zod_1 = require("zod");
const app_module_js_1 = require("./app.module.js");
async function bootstrap() {
    zod_1.z.config(zod_1.z.locales.th());
    const app = await core_1.NestFactory.create(app_module_js_1.AppModule);
    app.enableVersioning({ type: common_1.VersioningType.URI });
    await app.listen(3000);
}
bootstrap();
//# sourceMappingURL=main.js.map