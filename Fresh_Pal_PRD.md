# Fresh Pal - App Product Requirement Document (PRD)

## 1. Document Overview
* **Project Name:** Fresh Pal
* **Target:** To tackle household food waste in Australia using an AI-powered smart home & mobile app context.
* **Core Instruction for Cursor AI:** * This is a scoped PRD tailored for phased development. 
  * The entire lifecycle loop from **Phase 1 to Phase 6 must maintain absolute logical closure**.
  * **Development / UI Deep Dive Focus:** **Phase 4 (Before Cooking)** and **Phase 5 (While Cooking)** require full implementation, deep interactive flows, and precise state management.
  * **Placeholder / Navigation Only:** **Phases 1, 2, 3, and 6** must exist in the architecture (e.g., Homepage entry icons, status bars, static lists) to preserve the system logic loop, but their deep sub-pages do not require detailed interactive implementation in the demo.

---

## 2. Global Architecture & Homepage Navigation Structure
To preserve the logical closure, the app adopts a classic Bottom Navigation Bar layout. The Homepage acts as the central dashboard hub.

### 2.1 Homepage Layout (UI/UX Blueprint)
* **Top Status Bar:** Displaying Phase 3) "Smart Fridge Inventory Status" (e.g., "3 items expiring soon").
* **Main Action Section:** A prominent, high-priority **"Start Cooking Today"** button. Clicking this triggers the core Phase 4 & 5 workflow.
* **Secondary Feature Grids (Placeholders/Entry Points):**
  * **Phase 1 Icon:** "Diet & Meal Planner" (Link to static user setup).
  * **Phase 2 Icon:** "Anti-Impulse Grocery List" (Link to static crossed-out item check list).
  * **Phase 6 Icon:** "Food Waste AI Report & Analytics" (Link to behavioral mock dashboard).

---

## 3. End-to-End User Journey System Logic (Phases 1-6)

### Phase 1) Plan for grocery (System Context / Entry Point)
* **Functional Logic:** User sets up profiles: headcount, budget saving vs. nutrition preference, and cooking duration. AI processes current fridge data to auto-generate customized recipes.
* **Cursor Implementation Rule:** Build a static User Setup Form component. Provide a mocked "Generate AI Recipe" button that transitions instantly into a pre-baked recipe to initiate Phase 4.

### Phase 2) Purchase on grocery (Data Foundation)
* **Functional Logic:** Prevent impulse buying. Users snap photos of items; AI auto-updates and matches grocery receipts, keeping an unambiguous crossed-out checkout line log.
* **Cursor Implementation Rule:** Static layout list showing crossed-out purchased ingredients. No live OCR needed for the demo; provide mock array data.

### Phase 3) Back Home and store (Inventory Dependency)
* **Functional Logic:** Food inventory checklist with auto-expiry tracking (Name, Expiry Date, Quantity). Guides storage orientation based on recipe recommendations.
* **Cursor Implementation Rule:** A basic interactive list component representing the fridge inventory. This data feeds directly into the Phase 4 meal ingredient confirmation sheet.

### Phase 4) Before cooking at home (CORE DETAILED DEVELOPMENT)
This phase governs the transition from "deciding to cook" to "mise en place" (pre-cooking preparation).
* **4.1 Interactive Recipe Confirmation Sheet (App Output & User Input)**
  * **Trigger:** User clicks "Start Cooking Today" -> Selects a recipe.
  * **UI Requirement:** Dynamic checklist showing:
    * Ingredient Names & Quantities (e.g., "300g Beef, 1 Broccoli").
    * Required Condiments & Cookware (e.g., "Soy Sauce, Oven, Skillet").
    * Total Estimated Prep & Cooking Duration.
  * **State Management:** User must check/confirm item availability (`useState` array of checked items) before the "Proceed" button unlocks.
* **4.2 Smart Prep & Defrost Notifications (App Notification System)**
  * **Logic:** Based on recipe parameters (e.g., "Beef requires 20 mins defrosting/marinating"), the app calculates back from the scheduled mealtime.
  * **Action:** Trigger local app notification or modal overlay simulating an active alert: *"Fresh Pal Alert: Time to take out your Beef for defrosting to eat by 18:30."*
* **4.3 Kitchen Smart Appliance Pre-heating Integration**
  * **Logic:** For recipes requiring pre-heating (Ovens, Smart Rice Cookers, Steamers), the confirmation sheet embeds a "One-Tap Pre-heat" button.
  * **Interconnection Interface:** Simulates smart appliance handshake. Supports mock commands for kitchen central smart home control via voice/gesture triggers.
  * **UI Feedback:** Displays live pre-heating progress status (e.g., *"Oven preheating to 180°C... 45% complete"*). Upon completion, fires a success state toast message.

### Phase 5) While cooking at home (CORE DETAILED DEVELOPMENT)
This phase handles the live execution of cooking, requiring specialized UX for high-distraction, hands-busy kitchen environments.
* **5.1 AI Voice Assistant & Computer Vision Correction Loop**
  * **UI Requirement:** Launches full-screen "Cooking Mode" with oversized typography, high-contrast layouts, and massive tap targets.
  * **Step-by-Step Guidance:** Render a clean progress bar tracking overall completion (e.g., *"Step 2 of 5: Sear the beef"*), alongside a dedicated step timer.
  * **AI Vision Simulation:** Embed a camera viewfinder placeholder framework. Simulate real-time computer vision error corrections (e.g., if heat is too high or timing deviates, trigger an automated AI voice warning overlay: *"Warning: Heat too high, turn down to medium now!"*).
* **5.2 Auto-Triggered Contextual Timers**
  * **Logic:** When a user advances to a step containing a time constraint (e.g., *"Simmer on low heat for 15 mins"*), the system **automatically instantiates and runs** an inline countdown timer. No manual user timer configuration allowed.
* **5.3 Multi-Appliance Task Concurrency & Remote Control**
  * **Dashboard Layout:** A multi-widget layout showing concurrent statuses of linked appliances (e.g., *"Rice Cooker: 10m left"*, *"Steamer: 5m left"*).
  * **Companion/Co-op Mode:** Interactive action to trigger a companion alert or voice broadcast calling another household member to assist (e.g., *"Hey Pal, broadcast to Subha to chop the spring onions"*).
  * **Remote Voice Commands Execution:** Simulate voice listener triggers enabling users to issue hands-free commands like *"Pal, turn off the range hood in 5 minutes"* or *"Pal, turn off the stove stove burner"* with immediate UI state updates.

### Phase 6) Threw away (Feedback Loop / Closure Entry)
* **Functional Logic:** Handles leftovers and records discarded spoiled/expired ingredients. Feeds statistics back to optimize the Phase 1 AI model.
* **Cursor Implementation Rule:** Build a simple post-cooking confirmation screen. Include checkbox choices for "Leftovers stored" or "Ingredients discarded", and show a mock **AI Emotional & Behavioral Feedback Report** summary outlining reduced carbon emissions/waste metrics.

---

## 4. Technical Constraints & Prompt Guidance for Cursor
When using this document to generate code via Cursor AI, append or reference the following settings:
1. **State Preservation:** Ensure changing tabs or entering "Cooking Mode" does not wipe out the simulated state of Phase 3 Fridge Inventory.
2. **Component Architecture:** Isolate `Phase4PrepConfirm.tsx` and `Phase5LiveCooking.tsx` as high-fidelity features. Keep other phases as lightweight, highly stylistic wrapper components with mock parameters.
3. **Mock Hardware Event Hub:** Create a simple custom hook (e.g., `useSmartAppliance`) that triggers mock state updates (e.g., changes pre-heating state from `false` to `true` with a 3-second `setTimeout` countdown to simulate hardware responses).
4. **Accessibility (Phase 5):** Apply massive interactive zones for any cooking mode screens, accounting for messy or occupied hands.
