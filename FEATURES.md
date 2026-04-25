# 🌟 EduMind - Detailed Features

Dokumentasi lengkap setiap fitur di EduMind.

---

## 🎯 Landing Page

**Path:** `/`  
**Type:** Public  
**Mobile:** ✅ Fully responsive

### Components

- Hero section dengan tagline "Kenali emosimu setiap hari"
- CTA buttons (Masuk / Daftar)
- Feature cards grid (4 main features)
- Benefits section
- Footer with branding

### Features

- Beautiful gradient background
- Feature showcase with icons
- Benefits list with checkmarks
- Call-to-action prominently placed
- Mobile-first responsive design

### Screenshot Layout

```
┌─────────────────────────┐
│   EduMind Logo          │
│   Kenali emosimu        │ ← Hero Title
│   [Masuk] [Daftar]      │ ← CTA Buttons
├─────────────────────────┤
│ 📝 Fitur 1              │
│ 😊 Fitur 2              │ ← Feature Cards
│ 💬 Fitur 3              │
│ 📰 Fitur 4              │
├─────────────────────────┤
│ ✅ Benefit 1            │
│ ✅ Benefit 2            │ ← Benefits
│ ✅ Benefit 3            │
│ ✅ Benefit 4            │
└─────────────────────────┘
```

---

## 🔐 Authentication System

### Login Page

**Path:** `/login`  
**Type:** Authentication  
**Roles:** Student (👨‍🎓) / Teacher (👩‍🏫)

#### Features

- Role selection toggle (Student/Teacher)
- Email input field
- Password input field
- Login button
- Demo access button
- Register link

#### Logic

```typescript
// If role === 'guru' → redirect to /dashboard-guru
// If role === 'siswa' → redirect to /dashboard
// If demo access → redirect to /dashboard
```

#### Validation

- Email format required
- Password required (min 6 chars)
- Role selection required

### Register Page

**Path:** `/register`  
**Type:** Authentication  
**Roles:** Student / Teacher

#### Fields

1. **Role Selection** - Student or Teacher
2. **Full Name** - Text input
3. **Email** - Email input with validation
4. **Password** - Min 6 characters
5. **Confirm Password** - Must match password

#### Validation

```typescript
✅ Name not empty
✅ Valid email format
✅ Password min 6 chars
✅ Passwords match
✅ No error → redirect to /login
```

#### Error Handling

- Error message displayed if validation fails
- Specific error messages for each validation
- Color coded error (red background)

---

## 👨‍🎓 Student Dashboard

**Path:** `/dashboard`  
**Type:** Protected  
**Mobile:** ✅ Full responsive

### Layout Sections

#### 1. Greeting Section

```
Halo, Ahmad Rizki! 👋
Senin, 15 Januari 2024
```

- Personalized greeting with user name
- Current date in Indonesian format
- Updated on every page load

#### 2. Mood Summary Card

```
┌──────────────────────┐
│ Mood Harimu Hari Ini │
│ 😊                   │ ← Emoji based on mood
│ Bahagia              │ ← Mood label
│         85%          │ ← Mood percentage
│    Sangat Baik!      │ ← Feedback
└──────────────────────┘
```

- Large card with gradient (blue to cyan)
- Shows current mood emoji
- Displays mood percentage
- Shows feedback message

#### 3. Weekly Mood Chart

- Line chart showing 7-day trend
- Data points marked with circles
- Gradient area under line
- Day labels at bottom
- Trend indicator (↑ improving)

#### 4. Quick Actions (4 Cards)

1. **Tulis Jurnal** - Navigate to journal
2. **Chat dengan Bot** - Open chatbot
3. **Lihat Statistik** - Go to mood tracking
4. **Baca Artikel** - View articles

#### 5. Daily Tips

```
┌─────────────────────┐
│ 💡 Tips Hari Ini    │
│ Ambil napas dalam   │
│ setiap jam untuk... │
└─────────────────────┘
```

- Yellow/amber background
- Light bulb icon
- Rotating daily tips

### Responsive Behavior

- **Mobile:** Single column layout, cards stack
- **Tablet:** 2-column grid
- **Desktop:** 1-2 column layout with sidebars

---

## 📝 Journal Feature

**Path:** `/jurnal`  
**Type:** Student-only  
**Main Feature:** Sentiment Analysis

### Components

#### 1. Journal Input Section

```
┌─────────────────────────────┐
│ Tuliskan perasaanmu di sini │
├─────────────────────────────┤
│ [Large textarea input]      │
│ Placeholder: "Ceritakan...  │ ← Smart placeholder
│                             │
│                             │
├─────────────────────────────┤
│ [💾 Simpan Jurnal]          │ ← Submit button
└─────────────────────────────┘
```

**Features:**

- 32-line textarea (h-32)
- Smart placeholder text as guide
- Disabled on submission (loading)
- Success message after save
- Auto-resets after 3 seconds

#### 2. Sentiment Analysis Result

After submit, shows:

```
┌──────────────────────────┐
│ 📊 Analisis Sentimen:    │
│ [😊 Positif]             │ ← Badge
│ [😐 Netral]              │ ← Option 2
│ [😔 Negatif]             │ ← Option 3
└──────────────────────────┘
```

**Analysis Algorithm:**

```typescript
function analyzeSentiment(text: string) {
  const positiveWords = [...(30 + keywords)];
  const negativeWords = [...(30 + keywords)];

  // Count matches
  positiveCount = text.includes(positiveWords);
  negativeCount = text.includes(negativeWords);

  // Return majority
  if (positive > negative) return "positive";
  if (negative > positive) return "negative";
  return "neutral";
}
```

#### 3. Riwayat Jurnal (History)

```
┌──────────────────────────┐
│ Riwayat Jurnal (5)       │
├──────────────────────────┤
│ 📅 Sen, 15 Jan 2024      │
│ Happy                    │
│ [😊 Positif]             │
│ "Cerita jurnal di sini..." │
├──────────────────────────┤
│ (More entries...)        │
└──────────────────────────┘
```

**Features:**

- All entries sorted by date (newest first)
- Entry count displayed
- Date formatted in Indonesian
- Emotion label
- Sentiment badge
- Full text preview

---

## 📊 Mood Tracking

**Path:** `/mood-tracking`  
**Type:** Student-only  
**Visualizations:** Charts, statistics

### Components

#### 1. Mood Selector

```
┌──────────────────────────┐
│ Pilih mood-mu hari ini   │
├──────────────────────────┤
│ 😊    😐    😔           │ ← 5 mood options
│ Bahagia  Cemas    Marah  │
│ ───    ───    ───        │
│ 😰    😠                │
└──────────────────────────┘
```

**5 Moods:**

1. 😊 Bahagia (Happy)
2. 😐 Netral (Neutral)
3. 😔 Sedih (Sad)
4. 😰 Cemas (Anxious)
5. 😠 Marah (Angry)

- Hover effects (bg changes)
- Click to select
- Success message when selected
- No persistence (demo)

#### 2. View Mode Toggle

```
[📅 Mingguan] [📅 Bulanan]
```

- Button toggle
- Active state (blue background)
- Default: Weekly view
- Switches chart data

#### 3. Chart Visualization

**Features:**

- Interactive line chart
- Gradient fill under line
- Grid lines for reference
- Point markers
- Day/week labels
- Auto-scales to data
- Smooth animations (SVG)

**Chart Data:**

```
Weekly:     Senin → Minggu (7 days)
Monthly:    Minggu 1 → Minggu 4
```

#### 4. Statistics Summary

```
┌─────┬─────┬─────┐
│ 😊  │ 😐  │ 😔  │
│ 4   │ 2   │ 1   │
│ Hari│ Hari│ Hari│
│Bahapia│Netral│Sedih│
└─────┴─────┴─────┘
```

- 3 stat cards with emoji
- Count of each mood type
- Large number display
- Small text label
- Color coded background

#### 5. Daily Details

```
┌──────────────────────────┐
│ Detail Mingguan          │
├──────────────────────────┤
│ 😊 Senin         85%     │
│    Stabil                │
├──────────────────────────┤
│ (More days...)           │
└──────────────────────────┘
```

**Per-day breakdown:**

- Emoji representation
- Day name
- Mood status text
- Percentage value
- Color-coded status

---

## 💬 Chatbot Feature

**Path:** `/chatbot`  
**Type:** Student-only  
**AI:** Sentiment-based responses

### UI Layout

```
┌──────────────────────────┐
│ 💬 Chat dengan EduMind   │
│ Ceritakan perasaanmu...  │
├──────────────────────────┤
│ [Bot message bubble]     │ ← Aligned left
│                          │
│             [User msg]   │ ← Aligned right
├──────────────────────────┤
│ [Input] [Send button]    │ ← Input area
└──────────────────────────┘
```

### Message Types

**Bot Messages:**

- Left-aligned
- Blue background (light blue for dark mode)
- No tail (rounded-bl-none)
- Empathetic text

**User Messages:**

- Right-aligned
- Blue background (darker blue)
- No tail (rounded-br-none)
- User text

**Typing Indicator:**

```
[● ● ●] ← Animated dots
```

### Smart Responses

#### Response Categories

**1. Stressed/Overwhelmed**

```typescript
if (text.includes("stres") || text.includes("tertekan")) {
  return chatbotResponses.stressed[random];
  // "Sepertinya kamu sedang merasa tertekan..."
}
```

**2. Anxious/Worried**

```typescript
if (text.includes("khawatir") || text.includes("cemas")) {
  return chatbotResponses.anxious[random];
  // "Kecemasan itu normal, tapi jangan biarkan..."
}
```

**3. Happy/Excited**

```typescript
if (text.includes("senang") || text.includes("bahagia")) {
  return chatbotResponses.happy[random];
  // "Senang mendengar kamu bahagia!"
}
```

**4. Default/Other**

```typescript
// Any other input
return chatbotResponses.default[random];
// "Itu menarik! Cerita lebih detail?"
```

### Response Database

- Each category has 3+ responses
- Randomly selected for variety
- Natural language
- Empathetic tone
- Supportive language

### Features

- Auto-scroll to latest message
- Typing animation (800ms delay)
- Input field clears after send
- Sends on button click
- Responsive text wrapping
- Max width on desktop

---

## 📰 EduNews

**Path:** `/edunews`  
**Type:** Public (no login required)  
**Content:** Educational articles

### Article Listing

```
┌──────────────────┐
│ 📰 EduNews       │
│ Tips artikel...  │
├──────────────────┤
│ [🔥 Article 1]  │
│ [Title]          │
│ [Description]    │
│ [Baca...]        │ ← Read button
├──────────────────┤
│ (More articles)  │
└──────────────────┘
```

### Article Structure

```typescript
{
  id: number,
  title: string,
  description: string,
  content: string,
  date: string (YYYY-MM-DD),
  category: 'Tips' | 'Edukasi',
  image: emoji,
}
```

### Features

**Article Card:**

- Card with white background
- Emoji icon (large)
- Category label
- Publication date
- Title (larger)
- Description (max 2 lines)
- "Baca Selengkapnya" link
- Hover shadow effect
- Clickable for modal

**Article Modal:**

- Full article popup
- Darkened background overlay
- Centered content card
- Close button (X)
- All content visible
- Scrollable if long

### Newsletter Section

```
┌────────────────────────────┐
│ Ingin artikel terbaru?     │
│ Daftarkan email untuk...   │
├────────────────────────────┤
│ [Email input] [Daftar btn] │
└────────────────────────────┘
```

- Gradient background (blue)
- Call-to-action
- Email input
- Subscribe button
- No actual email processing (demo)

---

## 👨‍🏫 Teacher Dashboard

**Path:** `/dashboard-guru`  
**Type:** Teacher-only  
**Purpose:** Class monitoring

### Dashboard Sections

#### 1. Summary Cards (2x2 Grid)

```
┌────┬────┐
│ 32 │ 18 │ ← Total & Happy
├────┼────┤
│ 10 │ 4  │ ← Neutral & Stressed
└────┴────┘
```

**Cards:**

- 👥 Total Siswa
- 😊 Bahagia (green)
- 😐 Netral (yellow)
- 😔 Stres (red)

**Info per card:**

- Large number
- Emoji icon
- Label text
- Color coding

#### 2. Class Trend Chart

```
Weekly class well-being percentage
📈 Line chart showing 7-day trend
```

**Features:**

- Same chart as student mood tracking
- Class-level aggregated data
- Percentage on Y-axis
- Days on X-axis
- Interpretation text below
- Shows improvement/decline trend

#### 3. At-Risk Alert

```
┌──────────────────────┐
│ ⚠️ Siswa Memerlukan  │
│    Perhatian         │
│ 3 siswa menunjukkan │
│ tanda-tanda...      │
└──────────────────────┘
```

- Red alert box
- Clear warning message
- Count of at-risk students
- Explanation text

#### 4. At-Risk Students List

```
Each student row:
┌──────────────────┐
│ 🔴 Budi Santoso  │ ← Risk level icon
│ Mood: stressed   │
│ [🔴 Tinggi]      │ ← Risk badge
├──────────────────┤
│ ▼ Expand         │
│ [📞 Hubungi]     │
│ [✅ Catat]       │
└──────────────────┘
```

**Features:**

- Expandable rows
- Risk level indicator (🔴 high, 🟡 medium)
- Last mood recorded
- Student email in expanded view
- Action buttons (Contact, Record)
- Recommendations per student

**Risk Levels:**

- 🔴 High (Tinggi) - Immediate attention needed
- 🟡 Medium (Sedang) - Monitor closely

#### 5. Resources Section

```
┌──────────────────────┐
│ 💡 Sumber Daya Guru │
├──────────────────────┤
│ 📄 Download laporan  │
│ 📚 Akses panduan     │
│ 🔔 Aktifkan notif    │
└──────────────────────┘
```

- Helpful resources
- Links to docs
- Settings for notifications
- Coaching materials

---

## 🔄 Navigation System

**Bottom Navigation (Mobile):**

```
[🏠] [📝] [📊] [💬] [📰]
Home Journal Mood Chat News
```

**Features:**

- Fixed at bottom on mobile (pb-24)
- Hidden on desktop (md:hidden)
- 5 main items
- Active state styling
- Icon + label
- Border highlight when active

**Routes:**

1. `/dashboard` - Home
2. `/jurnal` - Journal
3. `/mood-tracking` - Mood
4. `/chatbot` - Chat
5. `/edunews` - News

---

## 🎨 Responsive Design

### Breakpoints

- Mobile: < 768px (full width)
- Tablet: 768px - 1024px (adaptive)
- Desktop: > 1024px (enhanced)

### Mobile Optimizations

- Large touch targets (44px+)
- Bottom navigation
- Full-width cards
- Stacked layout
- Simplified modals
- Large fonts

### Desktop Enhancements

- Sidebar (future)
- Multi-column layout
- More data density
- Enhanced interactions
- Keyboard navigation

---

## 🌙 Dark Mode

### Implementation

```typescript
// Tailwind dark mode classes
className = "bg-white dark:bg-slate-800";
className = "text-gray-900 dark:text-white";
```

### Colors

- Light: white & light grays
- Dark: slate colors (#0f172a, etc)
- Preserved contrast ratios
- Colors adjust automatically

---

## 🔐 Data Privacy

### Student Data

- Journal entries are private
- Only visible to user
- Not shared with anyone
- Deleted on logout

### Teacher Access

- Only see aggregate data
- Class-level statistics
- Student mood trends (anonymous option)
- Contact info for alerts

### No Persistence

- All data is in browser memory
- Resets on page refresh
- No backend storage (demo)
- No persistent login

---

**End of Features Documentation**

For customization guides, see `CUSTOMIZATION.md`
