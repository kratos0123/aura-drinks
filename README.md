# 🌿 Aura Drinks — Full Stack Project

## Project Structure

```
aura-drinks/
├── app/
│   ├── layout.tsx                  # Root layout with fonts & providers
│   ├── page.tsx                    # Landing page (3D bottle + flavor slider)
│   ├── menu/
│   │   └── page.tsx                # Bento-grid menu with drink stats
│   ├── cart/
│   │   └── page.tsx                # Cart & Checkout page
│   ├── admin/
│   │   └── page.tsx                # Admin Dashboard (CRUD)
│   └── api/
│       ├── drinks/
│       │   ├── route.ts            # GET all drinks, POST new drink
│       │   └── [id]/
│       │       └── route.ts        # GET, PUT, DELETE single drink
│       └── ai-mixology/
│           └── route.ts            # AI chatbot endpoint
├── components/
│   ├── Navbar.tsx
│   ├── CartProvider.tsx            # Context for cart state
│   ├── DrinkCard.tsx
│   ├── MixologyChat.tsx            # AI chatbot widget
│   ├── SplineBottle.tsx            # 3D bottle viewer
│   └── FlavorSlider.tsx
├── lib/
│   ├── supabase.ts                 # Supabase client
│   └── types.ts                   # TypeScript types
├── public/
│   └── textures/                  # Any grain/texture assets
├── tailwind.config.ts
├── next.config.ts
└── .env.local                     # Environment variables
```

## Setup Instructions

### 1. Install Dependencies
```bash
npx create-next-app@latest aura-drinks --typescript --tailwind --app
cd aura-drinks

npm install @supabase/supabase-js framer-motion @splinetool/react-spline
npm install @splinetool/runtime lucide-react clsx
```

### 2. Environment Variables (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_key   # For Mixology AI
ADMIN_SECRET=your_admin_password  # Simple admin auth
```

### 3. Supabase Table Setup
Run this SQL in your Supabase dashboard:
```sql
create table drinks (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  tagline text,
  description text,
  flavor text,
  color text,          -- hex color for UI
  image_url text,
  price numeric(5,2),
  energy_score int,    -- 0-100
  hydration_score int, -- 0-100
  caffeine_mg int,
  ingredients text[],
  moods text[],        -- for AI matching e.g. ['focused','calm']
  is_featured boolean default false,
  created_at timestamptz default now()
);

-- Seed data
insert into drinks (name, tagline, flavor, color, price, energy_score, hydration_score, caffeine_mg, moods, is_featured)
values
  ('Aurora Bloom', 'Elderflower & Rose Mist', 'Floral', '#D4B5C8', 5.99, 60, 85, 0, ARRAY['calm','romantic','relaxed'], true),
  ('Terra Rush', 'Cold Brew & Cacao Earth', 'Bold', '#6B4226', 6.49, 95, 40, 150, ARRAY['focused','energized','productive'], true),
  ('Celeste Mist', 'Blue Spirulina & Mint', 'Cool', '#7EC8C8', 5.49, 45, 95, 0, ARRAY['refreshed','calm','balanced'], true),
  ('Solar Burst', 'Mango Yuzu & Ginger', 'Citrus', '#F4A460', 5.99, 80, 70, 80, ARRAY['happy','energized','adventurous'], false),
  ('Verdant Drop', 'Matcha & Coconut Water', 'Earthy', '#7CB87A', 6.99, 70, 90, 70, ARRAY['focused','zen','balanced'], false);
```

---

## All Source Files Below
See individual `.tsx` and `.ts` files for implementation.
