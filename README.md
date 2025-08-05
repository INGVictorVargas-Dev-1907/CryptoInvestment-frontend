# 📊 CryptoInvestment Frontend

Frontend moderno para la plataforma **CryptoInvestment**, diseñada para visualizar, gestionar y analizar portafolios de criptomonedas en tiempo real. Construido con React + TypeScript, TailwindCSS y WebSockets, este proyecto ofrece una experiencia profesional, accesible y portable entre entornos.

---

## 🚀 Características

- 🔐 Autenticación con login y registro
- 📈 Visualización de precios, gráficos y velas japonesas
- 💼 Gestión de portafolio con feedback visual
- 🔍 Búsqueda inteligente de criptomonedas
- ⚡ Actualización en tiempo real vía WebSocket
- 📦 Arquitectura modular y tipada con TypeScript
- 🧪 Validaciones y documentación automática con Swagger (backend)
- 🎨 Estilos responsivos con TailwindCSS
- ✅ Notificaciones personalizadas con react-hot-toast

---

## 🛠️ Tecnologías

| Tecnología         | Uso                                      |
|--------------------|-------------------------------------------|
| React + TypeScript | UI reactiva y tipado estricto             |
| Vite               | Bundler ultrarrápido                      |
| TailwindCSS        | Estilos utilitarios y responsivos         |
| Socket.IO          | Datos en tiempo real                      |
| Recharts           | Gráficos de línea y barras                |
| lightweight-charts | Gráficos tipo vela japonesa               |
| Axios              | Cliente HTTP centralizado                 |
| React Router       | Navegación SPA                            |
| React Hot Toast    | Feedback visual inmediato                 |

---

## 📦 Instalación

```bash
# Clona el repositorio
git clone https://github.com/tu-usuario/crypto-investment-frontend.git
cd crypto-investment-frontend

# Instala dependencias
npm install

VITE_API_URL=http://localhost:3001/api
🧱 Estructura del proyecto
src/
├── assets/               # Imágenes y recursos estáticos
├── components/           # Componentes reutilizables
│   ├── Auth/             # Login y registro
│   ├── Dashboard/        # UI principal y visualizaciones
├── context/              # Contexto global de autenticación
├── services/             # API centralizada con Axios
├── config/               # Configuración de toasts y estilos
├── types/                # Interfaces TypeScript compartidas
├── App.tsx               # Componente raíz
├── main.tsx              # Punto de entrada
```

---

## 🔧 Desarrollo

### Scripts Disponibles

**Frontend:**
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construcción para producción
- `npm run preview` - Vista previa de producción

La aplicación estará disponible en:
- Frontend: `http://localhost:5173`

---

## 📈 Rendimiento

- **Índices de base de datos** optimizados
- **Conexiones pooling** para MySQL
- **Compresión HTTP** habilitada
- **Lazy loading** de componentes React
- **Memoización** de cálculos pesados
- **WebSockets** para actualizaciones eficientes

---

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run test
```

---

## 🏛️ Arquitectura Hexagonal

### Domain Layer (Dominio)
- **Entities**: Modelos de datos puros
- **Repositories**: Interfaces de acceso a datos
- **Services**: Lógica de negocio

### Application Layer (Aplicación)
- **Use Cases**: Casos de uso específicos
- **DTOs**: Objetos de transferencia de datos

### Infrastructure Layer (Infraestructura)
- **Repositories**: Implementaciones concretas
- **Services**: Servicios externos (APIs, DB)

### Interface Layer (Interfaz)
- **Controllers**: Controladores HTTP
- **Routes**: Definición de rutas
- **Middleware**: Middleware personalizado

---

## 🔒 Seguridad

- **JWT Tokens** para autenticación stateless
- **Bcrypt** para hashing de contraseñas (12 rounds)
- **Helmet** para headers de seguridad HTTP
- **Rate Limiting** para prevenir ataques
- **CORS** configurado para frontend específico
- **Validación de entrada** en todos los endpoints

---

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop** (>1024px)
- **Tablet** (768px - 1024px)
- **Mobile** (<768px)

---

## 🤝 Contribuir
1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

---

## 📄 Licencia
Este proyecto está bajo la licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente.

---
## ✨ Autor
Desarrollado por Victor Alfonso Vargas Diaz — Desarrollador Full Stack obsesionado con la excelencia técnica, la portabilidad y la prevención de errores humanos.