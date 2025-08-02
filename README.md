# 🌡️ Temperature Converter

This is a simple and interactive **Temperature Converter** web application built using HTML, CSS, and JavaScript. It allows users to input a temperature in either **Celsius**, **Fahrenheit**, or **Kelvin**, and instantly see the converted values in the other two units.

---

## 📌 Features

- ✅ Real-time conversion between Celsius, Fahrenheit, and Kelvin
- 🔁 Auto-converts on input change (onchange event)
- 🧹 One-click reset button to clear all fields
- 📱 Responsive layout for basic mobile support

---

## 🚀 Live Preview

You can host it locally or deploy it on GitHub Pages or Netlify for a live demo.

---

## 📸 UI Screenshots

> Make sure you have these screenshots in a `screenshots/` folder

### 🌡️ Default Input View
![View](screenshots/1.png)

---

## 🛠️ Tech Stack

- **HTML5** – Page structure
- **CSS3** – Styling and layout
- **JavaScript (Vanilla)** – Core logic for temperature conversions

---

## 🧪 How It Works

- Enter a value in any of the input fields.
- The other two fields will automatically update with the converted values.
- Click the **Reset** button to clear all fields.

---

## 📁 Folder Structure

temperature-converter/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
├── input-view.png
├── converted-temp.png
└── reset-view.png

---

## 🧠 Logic Behind the Conversion

- **Celsius to Fahrenheit**: `F = C × 1.8 + 32`
- **Celsius to Kelvin**: `K = C + 273.32`
- **Fahrenheit to Celsius**: `C = (F - 32) ÷ 1.8`
- **Kelvin to Celsius**: `C = K - 273.32`

> Note: This version uses 273.32 as the Kelvin offset instead of 273.15 for simplicity.

---

## 🙋‍♂️ Author

**Anuj Banote** – [GitHub Profile](https://github.com/AnujBanote)




