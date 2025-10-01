.

🚀 Redux Toolkit (RTK) + FakeStore API Loyihasi
Ushbu loyiha Redux Toolkit yordamida asinxron ma'lumotlarni boshqarish, foydalanuvchi autentifikatsiyasi (login/logout) va API orqali CRUD (Yaratish, O'qish, Yangilash, O'chirish) operatsiyalarini samarali amalga oshirishni namoyish etadi.

💡 Loyiha Maqsadlari va Texnologiyalar
Maqsad	Foydalanilgan Texnologiya
Frontend Framework	React
Global State Boshqaruvi	Redux Toolkit
Asinxron API Chaquvi	createAsyncThunk (Redux) + axios
API Manbasi	FakeStore API (Login, Cart, Product endpoints)
Autentifikatsiya	localStorage orqali Token Boshqaruvi

Экспортировать в Таблицы
📈 Statistika va Diagrammalar
Hozirgi holatda bu turdagi loyihaning kodi ichida statistik grafiklar yaratilmaydi. Ammo, README.md ga quyidagi Vizual Diagrammalarni kiritish orqali loyihaning tuzilishini tushuntirish mumkin:

Redux Ma'lumotlar Oqimi Diagrammasi
Bu diagramma loyihangizdagi autentifikatsiya jarayonining qanday ishlashini tushuntiradi.

Фрагмент кода

graph TD
    A[React Component (Login.jsx)] --> B(dispatch(loginUser(data)));
    B --> C(createAsyncThunk: loginUser);
    C --> D{API /auth/login};
    D -- Muvaffaqiyatli --> E[loginUser/fulfilled (Token)];
    D -- Xato --> F[loginUser/rejected (Xato Xabari)];
    E --> G[Auth Slice: token + localStorage saqlash];
    F --> G[Auth Slice: error saqlash];
    G --> A;
(Izoh: Bu diagrammani o'zingizning README.md faylingizda to'g'ri ko'rsatish uchun Mermaid.js yoki shunga o'xshash vositalardan PNG/SVG qilib foydalanishingiz mumkin.)

🛠️ Loyihani O'rnatish
Loyihani mahalliy kompyuteringizda ishga tushirish uchun quyidagi bosqichlarni bajaring:

1. Bog'liqliklarni o'rnatish
Bash

# Loyiha papkasiga o'ting
cd your-project-directory

# Kerakli paketlarni o'rnating
npm install react react-dom @reduxjs/toolkit react-redux axios
# Yoki
yarn add react react-dom @reduxjs/toolkit react-redux axios
2. Loyihani Ishga Tushirish
Bash

npm start
# Yoki
yarn start
Loyihangiz odatda http://localhost:3000 manzilida ochiladi.

⚙️ Foydalanish Tartibi (Modullar)
1. Autentifikatsiya (Login/Logout)
Modul	Vazifa
authSlice.js	loginUser thunki orqali username va password yuboriladi. Muvaffaqiyatli bo'lsa, javob tokeni localStorage va Redux state'ida saqlanadi. logout actioni token/localStorage'ni tozalaydi.
Login.jsx	Kirish formasi komponenti. useSelector orqali isLoading, error va token holatlarini ko'rsatadi.

Экспортировать в Таблицы
Test Ma'lumotlari (FakeStore API):

Username: johnd

Password: m3rryg4l

2. Savatchalar/Postlar Boshqaruvi (CRUD misoli)
Modul	Vazifa
cartSlice.js	getCarts (O'qish) va deleteCart (O'chirish) thunklarini o'z ichiga oladi. deleteCart muvaffaqiyatli bo'lsa, ro'yxatni mahalliy ravishda filter usuli orqali yangilaydi.
Carts.jsx	Savatchalar ro'yxatini ko'rsatuvchi, Tahrirlash va O'chirish tugmalariga ega komponent.

Экспортировать в Таблицы
📂 Fayl Tuzilishi
Loyiha quyidagi asosiy Redux va React fayllaridan iborat:

src/
├── features/
│   ├── authSlice.js      # Login/Logout mantig'i
│   ├── cartSlice.js      # Savatchalar CRUD mantig'i
│   ├── postSlice.js      # Postlar uchun joy (ixtiyoriy)
│   └── userSlice.js      # Boshqa foydalanuvchi ma'lumotlari (ixtiyoriy)
├── components/
│   └── Login.jsx         # Login formasi komponenti
│   └── Carts.jsx         # Savatchalar ro'yxati komponenti
├── store.js              # Redux Store konfiguratsiyasi
└── App.jsx
🛑 Muammolarni Hal Qilish
"Invalid Hook Call" Xatosi: Aksariyat hollarda bu store.js faylida komponentni reduktor o'rniga berish natijasida kelib chiqadi. Tekshiring: reducer: { auth: loginReducer } ekanligiga ishonch hosil qiling.

Login Xatoligi: Har doim Fakestore API tomonidan taqdim etilgan to'g'ri test ma'lumotlaridan foydalanayotganingizga ishonch hosil qiling.

Token Yo'qolishi: Agar token yo'qolsa, brauzerning Local Storage qismini tekshiring, u yerda token kaliti mavjud bo'lishi kerak.








readme.md qilib ber

Avvalgi so'rovingizga binoan, mana sizning Redux Toolkit Autentifikatsiya va CRUD loyihangiz uchun to'liq va professional README.md fayli.

🚀 Redux Toolkit (RTK) + FakeStore API Loyihasi
Ushbu loyiha React va Redux Toolkit yordamida global holatni boshqarish, asinxron ma'lumotlarni yuklash (data fetching), foydalanuvchi autentifikatsiyasi (login/logout) va CRUD operatsiyalarini amalga oshirishni ko'rsatadi. Loyiha FakeStore API bazasidan foydalanadi.

💡 Asosiy Texnologiyalar
Kategoriya	Texnologiya	Maqsad
Frontend	React	Komponentga asoslangan UI tuzish.
State Boshqaruvi	Redux Toolkit	Global, prediktiv holatni (state) boshqarish.
Asinxron Logic	createAsyncThunk	API chaqiriqlari (Login, Get Carts, Delete Cart) uchun.
HTTP Client	axios	API so'rovlarini yuborish.
API Manbasi	FakeStore API	RESTful data (Auth, Products, Carts) manbai.

Экспортировать в Таблицы
🛠️ O'rnatish va Ishga Tushirish
Loyihani mahalliy kompyuteringizda ishga tushirish uchun quyidagi amallarni bajaring:

1. Bog'liqliklarni O'rnatish
Bash

# Loyiha katalogiga o'ting
cd your-project-name

# Barcha node_modules paketlarini o'rnating
npm install 
# yoki
yarn install
2. Loyihani Ishga Tushirish
Bash

# Loyihani mahalliy serverda ishga tushirish
npm start
# yoki
yarn start
Loyihangiz odatda http://localhost:3000 manzilida ochiladi.

🔑 Autentifikatsiyadan Foydalanish
Loyihaning muhim qismi bu Login funksiyasidir. Sizdan Faqatsiz FakeStore API tomonidan taqdim etilgan test foydalanuvchilaridan foydalanishingiz talab etiladi.

Holat	Fayl	Kalit Ma'lumot
Login Logic	authSlice.js	loginUser thunki
Komponent	Login.jsx	useDispatch orqali login chaqiriladi.

Экспортировать в Таблицы
Test Ma'lumotlari
Tizimga kirish uchun quyidagi ma'lumotlardan foydalaning:

Maqsad	Username	Password
Asosiy User	johnd	m3rryg4l
Ikkinchi User	mor_2314	83r5^_

Экспортировать в Таблицы
ℹ️ Muvaffaqiyatli kirishdan so'ng, token brauzerning Local Storage qismida token nomi ostida saqlanadi.

🔄 Redux State Tuzilishi
Sizning Redux Store'ingiz store.js faylida quyidagicha tuzilgan:

JavaScript

const store = configureStore({
  reducer: {
    post: postReducer,
    user: userReducer,
    cart: cartReducer,
    auth: loginReducer, // Login va Logout holatini boshqaradi
  },
});
Muhim Reducer'lar
auth:

Ma'lumot: token, isLoading, error.

Vazifasi: Tokenni saqlash, login holatini kuzatish, logout actioni orqali token va localStorage ni tozalash.

cart:

Ma'lumot: cart (savatlar massivi), isLoading, isError.

Vazifasi: getCarts (Read) orqali savatchalarni yuklash va deleteCart (Delete) orqali savatchani o'chirib, UI ro'yxatini yangilash.

📊 Redux Oqimi (Flow)
Quyidagi diagramma login operatsiyasi uchun ma'lumotlarning React'dan API'ga va Redux Store'ga qanday qaytishini ko'rsatadi:


Фрагмент кода

graph TD
    A[Login.jsx Form] --> B(dispatch(loginUser(data)));
    B --> C(authSlice: createAsyncThunk);
    C --> D{axios.post(FAKESTORE_AUTH)};
    D -- 200/Muvaffaqiyatli --> E[loginUser/fulfilled (Token)];
    D -- 401/Xato --> F[loginUser/rejected (Xato Xabari)];
    E --> G[Store: state.auth.token saqlash & localStorage];
    F --> G[Store: state.auth.error saqlash];
    G --> A;
(Bu diagramma Redux Toolkit yordamida asinxron jarayonlarni boshqarishning standart usulini aks ettiradi.)







