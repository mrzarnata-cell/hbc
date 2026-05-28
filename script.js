// ─── Data ──────────────────────────────────────────────
const SERVICES = [
  { id: 'hair-1', category: 'Hair Care', name: 'Balayage', duration: '2h', desc: 'Hand-painted highlights for a natural, sun-kissed look.' },
  { id: 'hair-2', category: 'Hair Care', name: 'Haircut & Blowout', duration: '1h', desc: 'Precision cut followed by a signature blow-dry.' },
  { id: 'hair-3', category: 'Hair Care', name: 'Deep Conditioning', duration: '45min', desc: 'Intensive moisture repair for damaged hair.' },
  { id: 'hair-4', category: 'Hair Care', name: 'Bridal Updo', duration: '1.5h', desc: 'Elegant upstyles for your special day.' },
  { id: 'nail-1', category: 'Nail Art & Care', name: 'Gel Extensions', duration: '1.5h', desc: 'Long-lasting gel nail extensions.' },
  { id: 'nail-2', category: 'Nail Art & Care', name: 'Classic Manicure', duration: '45min', desc: 'Shaping, cuticle care, and polish.' },
  { id: 'nail-3', category: 'Nail Art & Care', name: 'Spa Pedicure', duration: '1h', desc: 'Luxurious foot soak, scrub, and polish.' },
  { id: 'nail-4', category: 'Nail Art & Care', name: 'Custom Nail Art', duration: '1h', desc: 'Unique hand-painted nail designs.' },
  { id: 'skin-1', category: 'Skincare & Facials', name: 'Glow Facial', duration: '1h', desc: 'Brightening facial for radiant skin.' },
  { id: 'skin-2', category: 'Skincare & Facials', name: 'Hydrafacial', duration: '1h', desc: 'Deep cleansing, extraction, and hydration.' },
  { id: 'skin-3', category: 'Skincare & Facials', name: 'Chemical Peel', duration: '45min', desc: 'Resurfaces and rejuvenates skin tone.' },
  { id: 'skin-4', category: 'Skincare & Facials', name: 'Microdermabrasion', duration: '1h', desc: 'Gentle exfoliation for smoother texture.' },
  { id: 'makeup-1', category: 'Makeup & Bridal', name: 'Evening Makeup', duration: '1h', desc: 'Glamorous look for evening events.' },
  { id: 'makeup-2', category: 'Makeup & Bridal', name: 'Bridal Package', duration: '3h', desc: 'Full bridal trial + day-of makeup.' },
  { id: 'makeup-3', category: 'Makeup & Bridal', name: 'Makeup Trial', duration: '1h', desc: 'Preview your look before the big day.' },
];

const STAFF = [
  { id: 'any', name: 'Any Available Staff', role: 'Let us assign the best', avatar: null },
  { id: 'amina', name: 'Amina', role: 'Senior Stylist', avatar: null },
  { id: 'sophie', name: 'Sophie', role: 'Nail Artist', avatar: null },
  { id: 'marie', name: 'Marie', role: 'Skincare Specialist', avatar: null },
  { id: 'claire', name: 'Claire', role: 'Makeup Artist', avatar: null },
];

const CATEGORIES = ['Hair Care', 'Nail Art & Care', 'Skincare & Facials', 'Makeup & Bridal'];

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
];

const TESTIMONIALS = [
  { name: 'Sarah M.', text: 'Absolutely the most luxurious salon experience I have ever had. From the moment I walked in, I felt like royalty. Amina is a magician with color!', rating: 5, service: 'Balayage' },
  { name: 'Jessica L.', text: 'My gel extensions lasted over three weeks and looked flawless the entire time. Sophie\'s attention to detail is unmatched.', rating: 5, service: 'Gel Extensions' },
  { name: 'Emma R.', text: 'The Hydrafacial left my skin glowing for days. Marie customized the treatment perfectly for my sensitive skin. Highly recommend!', rating: 5, service: 'Hydrafacial' },
  { name: 'Olivia T.', text: 'Claire did my bridal makeup and I have never felt more beautiful. She truly understood the vision and made it even better. Thank you!', rating: 5, service: 'Bridal Package' },
  { name: 'Sophie K.', text: 'The atmosphere is so calm and elegant. I come here for the spa pedicure every month and it is my favorite self-care ritual.', rating: 5, service: 'Spa Pedicure' },
  { name: 'Maya D.', text: 'Best haircut I have ever had. Amina listened to exactly what I wanted and delivered beyond expectations. The blowout was perfection.', rating: 5, service: 'Haircut & Blowout' },
];

// ─── State ──────────────────────────────────────────────
let state = {
  step: 1,
  selectedServices: [],
  selectedStaff: 'any',
  selectedDate: null,
  selectedTime: null,
  client: { name: '', email: '', phone: '', notes: '' },
};

let currentMonth, currentYear;

// ─── DOM refs ──────────────────────────────────────────
const modalOverlay = document.getElementById('bookingOverlay');
const modal = document.getElementById('bookingModal');
const stepContent = document.getElementById('stepContent');
const stepDots = document.querySelectorAll('.step-dot');
const stepLines = document.querySelectorAll('.step-line');

// ─── Open / Close ─────────────────────────────────────
function openBooking(serviceName) {
  state = { step: 1, selectedServices: [], selectedStaff: 'any', selectedDate: null, selectedTime: null, client: { name: '', email: '', phone: '', notes: '' } };
  if (serviceName) {
    const found = SERVICES.find(s => s.name === serviceName);
    if (found) state.selectedServices = [found];
  }
  modalOverlay.classList.add('open');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderStep();
}

function closeBooking() {
  modalOverlay.classList.remove('open');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Render step ──────────────────────────────────────
function renderStep() {
  updateSteps();
  switch (state.step) {
    case 1: renderStep1(); break;
    case 2: renderStep2(); break;
    case 3: renderStep3(); break;
    case 4: renderStep4(); break;
    case 5: renderStep5(); break;
  }
}

function updateSteps() {
  stepDots.forEach((dot, i) => {
    const num = i + 1;
    dot.classList.toggle('active', num === state.step);
    dot.classList.toggle('completed', num < state.step);
    dot.textContent = num < state.step ? '✓' : num;
  });
  stepLines.forEach((line, i) => {
    const num = i + 1;
    line.classList.toggle('completed', num < state.step);
  });
}

// ─── Step 1: Services ─────────────────────────────────
function renderStep1() {
  let html = `
    <div class="p-6 md:p-10">
      <h3 class="font-serif text-2xl md:text-3xl text-[#2d2a24] mb-2">Choose Your Services</h3>
      <p class="text-[#8a8580] mb-6 text-sm">Select one or more services below.</p>
      <div class="flex flex-wrap gap-2 mb-6">
        <button class="tab-btn px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 bg-[#2d2a24] text-white" data-cat="all">All</button>
        ${CATEGORIES.map(c => `<button class="tab-btn px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 bg-[#f5efe8] text-[#4a4540] hover:bg-[#e8d5a8]" data-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="space-y-3 max-h-[300px] overflow-y-auto pr-2" id="serviceList">
        ${SERVICES.map(s => {
          const sel = state.selectedServices.some(x => x.id === s.id);
          return `
            <div class="service-option flex items-center gap-4 ${sel ? 'selected' : ''}" data-id="${s.id}">
              <div class="check ${sel ? 'checked' : ''}">
                <svg class="hidden w-3 h-3 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6l3 3 5-5"/></svg>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <span class="font-medium text-[#2d2a24]">${s.name}</span>
                </div>
                <div class="flex items-center gap-2 text-xs text-[#8a8580] mt-1">
                  <span>${s.category}</span>
                  <span>·</span>
                  <span>${s.duration}</span>
                </div>
                <p class="text-xs text-[#8a8580] mt-1">${s.desc}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="flex items-center justify-between mt-6 pt-4 border-t border-[#f5efe8]">
        <div>
          <span class="text-sm text-[#8a8580]">Selected: <strong class="text-[#2d2a24]">${state.selectedServices.length}</strong></span>
          
        </div>
        <button class="px-8 py-3 bg-[#c9a96e] text-white text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#2d2a24]" onclick="goStep(2)" ${state.selectedServices.length === 0 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>Continue</button>
      </div>
    </div>
  `;
  stepContent.innerHTML = html;

  document.querySelectorAll('.service-option').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.id;
      const svc = SERVICES.find(s => s.id === id);
      const idx = state.selectedServices.findIndex(x => x.id === id);
      if (idx > -1) state.selectedServices.splice(idx, 1);
      else state.selectedServices.push(svc);
      renderStep1();
    });
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('bg-[#2d2a24]', 'text-white');
        b.classList.add('bg-[#f5efe8]', 'text-[#4a4540]');
      });
      btn.classList.remove('bg-[#f5efe8]', 'text-[#4a4540]');
      btn.classList.add('bg-[#2d2a24]', 'text-white');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.service-option').forEach(el => {
        const id = el.dataset.id;
        const svc = SERVICES.find(s => s.id === id);
        el.style.display = (cat === 'all' || svc.category === cat) ? 'flex' : 'none';
      });
    });
  });
}

// ─── Step 2: Staff ────────────────────────────────────
function renderStep2() {
  let html = `
    <div class="p-6 md:p-10">
      <h3 class="font-serif text-2xl md:text-3xl text-[#2d2a24] mb-2">Choose Your Stylist</h3>
      <p class="text-[#8a8580] mb-6 text-sm">Select a professional or leave it to us.</p>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        ${STAFF.map(s => {
          const sel = state.selectedStaff === s.id;
          return `
            <div class="staff-option rounded-xl text-center ${sel ? 'selected' : ''}" data-id="${s.id}">
              <div class="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#e8c4b8] to-[#c9a96e] flex items-center justify-center text-white text-xl font-serif font-semibold mb-3 relative">
                ${s.avatar ? `<img src="${s.avatar}" alt="${s.name}" class="w-full h-full rounded-full object-cover">` : s.name.charAt(0)}
                ${sel ? '<div class="absolute -top-1 -right-1 w-6 h-6 bg-[#c9a96e] rounded-full flex items-center justify-center"><svg class="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6l3 3 5-5"/></svg></div>' : ''}
              </div>
              <p class="font-medium text-sm text-[#2d2a24]">${s.name}</p>
              <p class="text-xs text-[#8a8580]">${s.role}</p>
            </div>
          `;
        }).join('')}
      </div>
      <div class="flex items-center justify-between mt-6 pt-4 border-t border-[#f5efe8]">
        
        <div class="flex gap-3">
          <button class="px-6 py-3 border border-[#e8d5a8] text-[#4a4540] text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#f5efe8]" onclick="goStep(1)">Back</button>
          <button class="px-8 py-3 bg-[#c9a96e] text-white text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#2d2a24]" onclick="goStep(3)">Continue</button>
        </div>
      </div>
    </div>
  `;
  stepContent.innerHTML = html;

  document.querySelectorAll('.staff-option').forEach(el => {
    el.addEventListener('click', () => {
      state.selectedStaff = el.dataset.id;
      renderStep2();
    });
  });
}

// ─── Step 3: Date & Time ──────────────────────────────
function renderStep3() {
  const now = new Date();
  if (!currentMonth || !currentYear) {
    currentMonth = now.getMonth();
    currentYear = now.getFullYear();
  }
  let html = `
    <div class="p-6 md:p-10">
      <h3 class="font-serif text-2xl md:text-3xl text-[#2d2a24] mb-2">Pick Date & Time</h3>
      <p class="text-[#8a8580] mb-6 text-sm">Select your preferred appointment time.</p>
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <div class="flex items-center justify-between mb-4">
            <button class="p-2 hover:bg-[#f5efe8] rounded-lg transition-colors" id="prevMonth"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
            <span class="font-serif text-lg text-[#2d2a24]">${new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
            <button class="p-2 hover:bg-[#f5efe8] rounded-lg transition-colors" id="nextMonth"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center mb-1">
            ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<span class="text-xs text-[#8a8580] font-medium py-1">${d}</span>`).join('')}
          </div>
          <div class="grid grid-cols-7 gap-1" id="calendarGrid">
            ${renderCalendar()}
          </div>
        </div>
        <div>
          <p class="text-sm font-medium text-[#2d2a24] mb-3">Available Times</p>
          <div class="grid grid-cols-2 gap-2" id="timeSlots">
            ${TIME_SLOTS.map(t => {
              const sel = state.selectedTime === t;
              return `<div class="time-slot rounded ${sel ? 'selected' : ''} ${!state.selectedDate ? 'opacity-40 cursor-not-allowed' : ''}">${t}</div>`;
            }).join('')}
          </div>
          ${!state.selectedDate ? '<p class="text-xs text-[#8a8580] mt-3">Please select a date first.</p>' : ''}
        </div>
      </div>
      <div class="flex items-center justify-between mt-6 pt-4 border-t border-[#f5efe8]">
        
        <div class="flex gap-3">
          <button class="px-6 py-3 border border-[#e8d5a8] text-[#4a4540] text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#f5efe8]" onclick="goStep(2)">Back</button>
          <button class="px-8 py-3 bg-[#c9a96e] text-white text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#2d2a24]" onclick="goStep(4)" ${!state.selectedDate || !state.selectedTime ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>Continue</button>
        </div>
      </div>
    </div>
  `;
  stepContent.innerHTML = html;
  attachCalendarListeners();
  attachTimeListeners();
}

function renderCalendar() {
  const today = new Date();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  let cells = '';
  for (let i = 0; i < firstDay; i++) cells += '<div class="calendar-day empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear}-${currentMonth}-${d}`;
    const dateObj = new Date(currentYear, currentMonth, d);
    const dayOfWeek = dateObj.getDay();
    const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isSunday = dayOfWeek === 0;
    const isSel = state.selectedDate && state.selectedDate.getDate() === d && state.selectedDate.getMonth() === currentMonth && state.selectedDate.getFullYear() === currentYear;
    const isToday = todayStr === dateStr;
    const disabled = isPast || isSunday;
    cells += `<div class="calendar-day ${isSel ? 'selected' : ''} ${isToday ? 'today' : ''} ${disabled ? 'disabled' : ''} ${isPast || isSunday ? '' : 'available'}" data-day="${d}">${d}</div>`;
  }
  return cells;
}

function attachCalendarListeners() {
  document.getElementById('prevMonth')?.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderStep3();
  });
  document.getElementById('nextMonth')?.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderStep3();
  });
  document.querySelectorAll('.calendar-day.available').forEach(el => {
    el.addEventListener('click', () => {
      const day = parseInt(el.dataset.day);
      state.selectedDate = new Date(currentYear, currentMonth, day);
      state.selectedTime = null;
      renderStep3();
    });
  });
}

function attachTimeListeners() {
  document.querySelectorAll('.time-slot:not(.opacity-40)').forEach(el => {
    el.addEventListener('click', () => {
      if (!state.selectedDate) return;
      state.selectedTime = el.textContent.trim();
      renderStep3();
    });
  });
}

// ─── Step 4: Client Info ──────────────────────────────
function renderStep4() {
  const staffName = STAFF.find(s => s.id === state.selectedStaff)?.name || '';
  let html = `
    <div class="p-6 md:p-10">
      <h3 class="font-serif text-2xl md:text-3xl text-[#2d2a24] mb-2">Your Details</h3>
      <p class="text-[#8a8580] mb-6 text-sm">We'll send the confirmation to this information.</p>
      <div class="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label class="block text-xs font-medium text-[#4a4540] mb-1 uppercase tracking-wide">Full Name *</label>
          <input type="text" id="clientName" value="${state.client.name}" class="w-full px-4 py-3 border border-[#e8d5a8] bg-white text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" placeholder="Your name" required>
        </div>
        <div>
          <label class="block text-xs font-medium text-[#4a4540] mb-1 uppercase tracking-wide">Email Address *</label>
          <input type="email" id="clientEmail" value="${state.client.email}" class="w-full px-4 py-3 border border-[#e8d5a8] bg-white text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" placeholder="your@email.com" required>
        </div>
        <div>
          <label class="block text-xs font-medium text-[#4a4540] mb-1 uppercase tracking-wide">Phone Number *</label>
          <input type="tel" id="clientPhone" value="${state.client.phone}" class="w-full px-4 py-3 border border-[#e8d5a8] bg-white text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" placeholder="+1 (555) 000-0000" required>
        </div>
        <div>
          <label class="block text-xs font-medium text-[#4a4540] mb-1 uppercase tracking-wide">Special Notes</label>
          <textarea id="clientNotes" rows="2" class="w-full px-4 py-3 border border-[#e8d5a8] bg-white text-sm focus:outline-none focus:border-[#c9a96e] transition-colors resize-none" placeholder="Allergies, preferences...">${state.client.notes}</textarea>
        </div>
      </div>
      <div class="bg-[#faf7f2] p-4 rounded-lg mb-6">
        <p class="text-sm font-medium text-[#2d2a24] mb-2">Summary</p>
        <div class="text-xs text-[#8a8580] space-y-1">
          <p>Services: ${state.selectedServices.map(s => s.name).join(', ')}</p>
          <p>Staff: ${staffName}</p>
          <p>Date: ${state.selectedDate ? state.selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : ''} at ${state.selectedTime || ''}</p>
          
        </div>
      </div>
      <div class="flex items-center justify-between mt-6 pt-4 border-t border-[#f5efe8]">
        
        <div class="flex gap-3">
          <button class="px-6 py-3 border border-[#e8d5a8] text-[#4a4540] text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#f5efe8]" onclick="goStep(3)">Back</button>
          <button class="px-8 py-3 bg-[#c9a96e] text-white text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#2d2a24]" id="confirmBtn">Confirm Booking</button>
        </div>
      </div>
    </div>
  `;
  stepContent.innerHTML = html;

  document.getElementById('confirmBtn')?.addEventListener('click', () => {
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    if (!name || !email || !phone) {
      if (!name) document.getElementById('clientName').style.borderColor = '#e74c3c';
      if (!email) document.getElementById('clientEmail').style.borderColor = '#e74c3c';
      if (!phone) document.getElementById('clientPhone').style.borderColor = '#e74c3c';
      return;
    }
    state.client = { name, email, phone, notes: document.getElementById('clientNotes').value.trim() };
    submitBooking();
  });

  ['clientName','clientEmail','clientPhone'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      document.getElementById(id).style.borderColor = '';
    });
  });
}

// ─── Submit booking to server ─────────────────────────
function submitBooking() {
  const staffName = STAFF.find(s => s.id === state.selectedStaff)?.name || '';
  const servicesList = state.selectedServices.map(s => s.name).join(', ');
  const dateStr = state.selectedDate ? state.selectedDate.toISOString() : '';
  const params = new URLSearchParams();
  params.append('Name', state.client.name);
  params.append('Email', state.client.email);
  params.append('Phone', state.client.phone);
  params.append('Services', servicesList);
  params.append('Staff', staffName);
  params.append('Date', dateStr);
  params.append('Time', state.selectedTime || '');
  params.append('Notes', state.client.notes);
  fetch('/book', { method: 'POST', body: params }).catch(() => {});
  goStep(5);
}

// ─── Step 5: Confirmation ─────────────────────────────
function renderStep5() {
  const staffName = STAFF.find(s => s.id === state.selectedStaff)?.name || '';
  const bookingId = 'HB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  let html = `
    <div class="p-6 md:p-10 text-center relative overflow-hidden">
      <div id="confettiContainer" class="absolute inset-0 pointer-events-none"></div>
      <div class="relative z-10">
        <div class="w-20 h-20 mx-auto rounded-full bg-[#c9a96e] flex items-center justify-center mb-6 pulse-ring relative">
          <svg class="w-8 h-8 text-white relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h3 class="font-serif text-2xl md:text-3xl text-[#2d2a24] mb-2">Booking Confirmed!</h3>
        <p class="text-[#8a8580] mb-6">Your appointment has been booked. A confirmation will be sent to <strong class="text-[#2d2a24]">${state.client.email}</strong></p>
        <div class="max-w-sm mx-auto bg-[#faf7f2] p-6 rounded-lg text-left mb-6">
          <div class="text-xs text-[#8a8580] uppercase tracking-wide mb-1">Booking Reference</div>
          <p class="font-mono text-lg text-[#c9a96e] font-semibold mb-4">${bookingId}</p>
          <div class="text-sm space-y-2 text-[#4a4540]">
            <div class="flex justify-between"><span class="text-[#8a8580]">Services</span><span class="text-right">${state.selectedServices.map(s => s.name).join(', ')}</span></div>
            <div class="flex justify-between"><span class="text-[#8a8580]">Staff</span><span>${staffName}</span></div>
            <div class="flex justify-between"><span class="text-[#8a8580]">Date</span><span>${state.selectedDate ? state.selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : ''}</span></div>
            <div class="flex justify-between"><span class="text-[#8a8580]">Time</span><span>${state.selectedTime || ''}</span></div>
            
          </div>
        </div>
        <button class="px-10 py-3 bg-[#c9a96e] text-white text-sm font-medium uppercase tracking-wider transition-all hover:bg-[#2d2a24]" onclick="closeBooking()">Done</button>
      </div>
    </div>
  `;
  stepContent.innerHTML = html;
  setTimeout(createConfetti, 200);
}

function createConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  const colors = ['#c9a96e', '#e8c4b8', '#d4a0a0', '#e8d5a8', '#2d2a24', '#f5efe8'];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.top = '-10px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (Math.random() * 6 + 4) + 'px';
    piece.style.height = (Math.random() * 6 + 4) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    container.appendChild(piece);
  }
}

// ─── Navigation ───────────────────────────────────────
function goStep(n) {
  state.step = n;
  renderStep();
}

// ─── Testimonials slider ──────────────────────────────
function initTestimonials() {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
  let idx = 0;
  const cards = track.children;
  const totalCards = cards.length;
  if (totalCards === 0) return;

  function updateSlider() {
    track.style.transform = `translateX(-${idx * 100}%)`;
  }

  document.getElementById('testPrev')?.addEventListener('click', () => {
    idx = (idx - 1 + totalCards) % totalCards;
    updateSlider();
  });
  document.getElementById('testNext')?.addEventListener('click', () => {
    idx = (idx + 1) % totalCards;
    updateSlider();
  });

  let autoSlide = setInterval(() => {
    if (window.innerWidth < 1024) {
      idx = (idx + 1) % totalCards;
      updateSlider();
    }
  }, 5000);

  track.addEventListener('touchstart', (e) => {
    const startX = e.touches[0].clientX;
    function onMove(ev) {
      const diff = startX - ev.touches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) idx = Math.min(idx + 1, totalCards - 1);
        else idx = Math.max(idx - 1, 0);
        updateSlider();
        track.removeEventListener('touchmove', onMove);
      }
    }
    track.addEventListener('touchmove', onMove);
    track.addEventListener('touchend', () => track.removeEventListener('touchmove', onMove), { once: true });
  });
}

// ─── Scroll reveal ────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// ─── Navigation active state ──────────────────────────
function initNav() {
  const links = document.querySelectorAll('.nav-underline');
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => observer.observe(s));
}

// ─── Mobile menu ──────────────────────────────────────
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('mobileNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ─── Init ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-open-booking]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openBooking(el.dataset.service || null);
    });
  });
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeBooking();
  });
  initTestimonials();
  initReveal();
  initNav();
  initMobileMenu();
});



