# Angular Travel Planner App with Gemini AI

A comprehensive Angular web application that generates personalized travel plans using Google's Gemini 2.0 Flash AI model. The app features user authentication, trip planning forms, and AI-powered travel suggestions.

## 🌟 Features

### 1. **User Authentication**
- Login page (Component-A) with credential validation
- Username: `admin` / Password: `admin123`
- Secure routing between login and dashboard

### 2. **Trip Planning Form**
- Input fields for:
  - Start Date
  - End Date
  - Trip Type (Business, Relax, Adventure, Family)
  - Destination
  - Budget
- Form validation before submission

### 3. **AI-Powered Travel Suggestions**
Using Google Gemini 2.0 Flash API, the app generates:
- **Day-wise travel plan** - Detailed itinerary for each day
- **Accommodation suggestions** - Hotel recommendations within budget
- **Local food recommendations** - Restaurant and cuisine suggestions
- **Packing checklist** - Essential items to pack
- **Travel safety tips** - Important safety guidelines
- **Estimated cost breakdown** - Budget allocation

### 4. **Beautiful UI**
- Modern, responsive design
- Clean card-based layout
- User-friendly form inputs
- Real-time API response display

## 📋 Project Structure

```
src/app/
├── component-a/          # Login component
├── component-b/          # Status/welcome component
├── triptype/             # Trip planning component
├── service/              # Gemini API service
├── app.component.*       # Root component
├── app-routing.module.ts # Route configuration
└── app.module.ts         # Module declarations
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v12+)
- npm (v6+)
- Angular CLI (v9+)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Trimaxsteel/angular-travel-planner.git
cd angular-travel-planner
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
ng serve --port 4201
ng serve  # or default port 4200
```

4. **Open in browser**
Navigate to `http://localhost:4200/` (or `http://localhost:4201/`)

## 🔑 Usage

### Login
1. Enter credentials:
   - Username: `admin`
   - Password: `admin123`
2. Click "Login" to access the travel planner

### Plan Your Trip
1. Fill in the trip details:
   - Select start and end dates
   - Choose a trip type
   - Enter destination city
   - Set your budget
2. Click "Submit Plan"
3. Wait for AI to generate your personalized travel plan
4. View the suggestions in beautifully formatted sections

## 🔧 Configuration

### Gemini API Key
The app uses Google Gemini 2.0 Flash API. The API key is configured in:
```
src/app/service/servicename.service.ts
```

To use your own API key:
1. Get an API key from [Google AI Studio](https://aistudio.google.com)
2. Replace `AIzaSyDrSS8_R0wY-m1kllpAp6YWXseSxdMVHlI` with your key

## 📦 Dependencies

- **@angular/core** - Core Angular framework
- **@angular/forms** - Form handling and validation
- **@angular/router** - Routing and navigation
- **@angular/common/http** - HTTP client for API calls
- **rxjs** - Reactive programming library

## 🏗️ Component Architecture

| Component | Purpose |
|-----------|---------|
| ComponentA | User login and authentication |
| ComponentB | Welcome/status message |
| TriptypeComponent | Trip planning form and Gemini API integration |
| ServicenameService | API communication with Gemini |

## 🌐 Routing

| Route | Component |
|-------|-----------|
| `/` | ComponentA (Login) |
| `/home` | TriptypeComponent (Trip Planner) |

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Simple validation (hardcoded for demo)
3. On successful login → Routes to `/home`
4. On failed login → Shows alert

## 🎨 Styling

- **Login Form**: Green (#4CAF50) theme with hover effects
- **Trip Planner**: Clean white cards with green borders
- **Responsive**: Works on desktop and tablet devices

## 🐛 Troubleshooting

### Port Already in Use
```bash
ng serve --port 4202  # Use a different port
```

### Module Not Found Errors
```bash
npm install  # Reinstall dependencies
```

### API Rate Limit
If you hit Gemini API limits, wait a moment and try again.

## 📝 Future Enhancements

- [ ] User registration and database integration
- [ ] Save favorite trips
- [ ] Trip sharing functionality
- [ ] Multi-language support
- [ ] Advanced filtering and sorting
- [ ] Payment integration for bookings
- [ ] Real hotel and flight integration

## 👨‍💻 Developer

**Trimaxsteel** (view19116@gmail.com)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to fork, modify, and submit pull requests.

## 📞 Support

For issues or questions, please open an issue on the GitHub repository.

---

**Made with ❤️ using Angular and Google Gemini AI**
