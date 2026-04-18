# Planner Mail – Outlook Kanban

Herramienta interna que muestra los correos de Outlook en un tablero Kanban basado en categorías, implementada como un **Outlook Add-in**.

## Estado actual del proyecto

- [x] Scaffolding completo del add-in (React + Vite + Office.js)
- [x] Manifest XML validado
- [x] Lógica de negocio de categorías implementada
- [x] Tablero Kanban con drag & drop
- [x] Integración con Outlook REST API (sin Azure AD)
- [ ] **Pendiente: desplegar en servidor Digital Ocean**
- [ ] Probar add-in funcionando en Outlook Web

---

## Arquitectura

```
addin/                          ← Outlook Add-in (foco principal)
├── src/
│   ├── components/Board        ← Tablero Kanban (drag & drop)
│   ├── components/Column       ← Columnas: Pendiente / Pausado / Culminado
│   ├── components/Card         ← Tarjeta de correo
│   ├── hooks/useOutlookMails   ← Fetch de correos agrupados por columna
│   ├── services/outlookRest    ← Llamadas a Outlook REST API
│   ├── utils/categories        ← Lógica de negocio de estados
│   └── App.jsx                 ← Espera Office.onReady()
├── public/assets/              ← Iconos del add-in
├── manifest.xml                ← Descriptor del add-in para Outlook
└── vite.config.js

backend/                        ← Alternativa futura con Azure AD (no activo aun)
frontend/                       ← Alternativa futura con Azure AD (no activo aun)
```

---

## Como funciona el Add-in

1. El usuario instala el add-in en Outlook Web desde un archivo `manifest.xml`
2. Al abrir un correo aparece el boton **"Abrir Kanban"**
3. El panel lateral carga la app React
4. La app obtiene un token de Exchange via `Office.js` (sin necesitar Azure AD)
5. Con ese token llama a la Outlook REST API para leer correos con categorias
6. El usuario mueve tarjetas entre columnas y actualiza la categoria en Outlook

---

## SIGUIENTE PASO: Desplegar en Digital Ocean

### Requisitos del servidor
- Ubuntu con Node.js 18+ instalado
- Nginx
- Dominio con HTTPS (Let's Encrypt) — **obligatorio para Office Add-ins**

### Pasos

**1. Conectarse al servidor**
```bash
ssh usuario@IP_DEL_SERVIDOR
```

**2. Clonar el repositorio**
```bash
git clone https://github.com/AlbertoKnow/planner_mail.git
cd planner_mail/addin
```

**3. Instalar dependencias y compilar**
```bash
npm install
npm run build
# Genera la carpeta dist/ con los archivos estaticos
```

**4. Configurar Nginx**
```nginx
server {
    listen 443 ssl;
    server_name TU_DOMINIO.com;

    ssl_certificate /etc/letsencrypt/live/TU_DOMINIO.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/TU_DOMINIO.com/privkey.pem;

    root /ruta/al/proyecto/addin/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**5. Obtener certificado SSL gratuito**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d TU_DOMINIO.com
```

**6. Actualizar el manifest.xml**

Reemplazar la URL de desarrollo con la URL real del servidor:
```bash
sed -i 's|https://landless-husked-retaining.ngrok-free.dev|https://TU_DOMINIO.com|g' manifest.xml
```

**7. Instalar el add-in en Outlook Web**
- Abrir outlook.office.com
- Abrir un correo → `...` → Obtener complementos
- Mis complementos → Agregar complemento personalizado → Agregar desde archivo
- Subir el `manifest.xml` actualizado

---

## Desarrollo local

```bash
cd addin
npm install
npm run dev        # Servidor en http://localhost:3000
```

Para exponer localmente usar ngrok (ya instalado en el equipo de trabajo):
```bash
ngrok http 3000
# Copiar la URL https://xxx.ngrok-free.app
# Reemplazar en manifest.xml y reinstalar el add-in en Outlook Web
```

---

## Columnas del Kanban

| Columna | Color | Regla |
|---|---|---|
| Pendiente | Azul | Estado por defecto |
| Pausado | Ambar | Coexiste con Pendiente |
| Culminado | Verde | Elimina Pendiente y Pausado |

---

## Tecnologias

- **React 18** + **Vite** — UI del add-in
- **Office.js** — Integracion con Outlook
- **@hello-pangea/dnd** — Drag & drop
- **Outlook REST API** — Lectura y actualizacion de correos (sin Azure AD)
