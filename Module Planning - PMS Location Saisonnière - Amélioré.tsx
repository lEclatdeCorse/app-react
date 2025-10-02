import React from 'react';
import { useState } from 'react';
import { Calendar, Plus, ChevronLeft, ChevronRight, CheckSquare, Users, Mail, Home, LogIn, LogOut, Sparkles, Search, Filter, Download, BarChart3, Send, Clock, Check, X, Edit2, Trash2, Wrench } from 'lucide-react';

const PlanningModule = () => {
  const [view, setView] = useState('month');
  const [selectedProperty, setSelectedProperty] = useState('all');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeModule, setActiveModule] = useState('planning');
  
  const [logements, setLogements] = useState([
    {
      id: 'villa-mer',
      name: 'Villa Mer',
      address: '15 Avenue de la Plage, 06000 Nice',
      capacity: 8,
      bedrooms: 4,
      bathrooms: 3,
      surface: 150,
      owner: 'Jean Bernard',
      ownerContact: '+33 6 11 22 33 44',
      features: 'Piscine, Vue mer, Climatisation, Parking',
      notes: 'Clés chez le gardien',
      pricePerNight: 250
    },
    {
      id: 'appt-centre',
      name: 'Appartement Centre',
      address: '8 Rue Principale, 06000 Nice',
      capacity: 4,
      bedrooms: 2,
      bathrooms: 1,
      surface: 65,
      owner: 'Marie Durand',
      ownerContact: '+33 6 55 66 77 88',
      features: 'Balcon, Ascenseur, Centre-ville',
      notes: 'Code digicode: 1234A',
      pricePerNight: 120
    },
    {
      id: 'maison-campagne',
      name: 'Maison Campagne',
      address: '22 Chemin Rural, 06100 Grasse',
      capacity: 6,
      bedrooms: 3,
      bathrooms: 2,
      surface: 120,
      owner: 'Paul Martin',
      ownerContact: '+33 6 99 88 77 66',
      features: 'Jardin, Barbecue, Calme',
      notes: 'Clés au bureau',
      pricePerNight: 180
    }
  ]);
  
  const [reservations, setReservations] = useState([
    {
      id: 1,
      propertyId: 'villa-mer',
      propertyName: 'Villa Mer',
      guestName: 'Martin Dupont',
      guestEmail: 'martin.dupont@email.com',
      guestPhone: '+33 6 12 34 56 78',
      checkIn: '2025-10-05',
      checkOut: '2025-10-12',
      numberOfGuests: 6,
      totalPrice: 1750,
      status: 'confirmed',
      source: 'airbnb'
    },
    {
      id: 2,
      propertyId: 'appt-centre',
      propertyName: 'Appartement Centre',
      guestName: 'Sophie Laurent',
      guestEmail: 'sophie.laurent@email.com',
      guestPhone: '+33 6 98 76 54 32',
      checkIn: '2025-10-08',
      checkOut: '2025-10-15',
      numberOfGuests: 3,
      totalPrice: 840,
      status: 'confirmed',
      source: 'manual'
    }
  ]);

  const [clientNotes, setClientNotes] = useState({
    'martin.dupont@email.com': 'Client régulier, préfère les étages élevés',
    'sophie.laurent@email.com': 'Allergique aux animaux'
  });

  const [emailTemplates, setEmailTemplates] = useState([
    {
      id: 1,
      name: 'Confirmation de réservation',
      subject: 'Merci pour votre réservation chez {{propertyName}}',
      body: 'Bonjour {{guestName}},\n\nNous vous remercions d\'avoir choisi {{propertyName}} pour votre séjour.\n\nVotre réservation est confirmée :\n- Check-in : {{checkIn}}\n- Check-out : {{checkOut}}\n- Nombre de personnes : {{numberOfGuests}}\n\nNous avons hâte de vous accueillir !\n\nCordialement,\nL\'équipe',
      trigger: 'after_booking',
      delay: 0,
      active: true
    },
    {
      id: 2,
      name: 'Proposition de services',
      subject: 'Découvrez nos services pour votre séjour',
      body: 'Bonjour {{guestName}},\n\nVotre séjour approche ! Nous souhaitons vous proposer nos services additionnels :\n\n- Ménage quotidien\n- Petit-déjeuner\n- Transfert aéroport\n- Location de vélo\n\nN\'hésitez pas à nous contacter pour plus d\'informations.\n\nÀ très bientôt,\nL\'équipe',
      trigger: 'days_after_booking',
      delay: 3,
      active: true
    },
    {
      id: 3,
      name: 'Consignes avant arrivée',
      subject: 'Votre arrivée à {{propertyName}} - Informations importantes',
      body: 'Bonjour {{guestName}},\n\nVotre séjour commence bientôt !\n\nVoici les informations pour votre arrivée :\n- Adresse : {{propertyAddress}}\n- Check-in : {{checkIn}} à partir de 15h\n- Code d\'accès : [À compléter]\n\nConsignes importantes :\n- Parking : [À compléter]\n- Clés : [À compléter]\n- WiFi : [À compléter]\n\nNous restons à votre disposition pour toute question.\n\nBon voyage !\nL\'équipe',
      trigger: 'days_before_checkin',
      delay: 3,
      active: true
    },
    {
      id: 4,
      name: 'Message de bienvenue',
      subject: 'Bienvenue à {{propertyName}} !',
      body: 'Bonjour {{guestName}},\n\nNous espérons que vous avez fait bon voyage !\n\nN\'hésitez pas à nous contacter si vous avez besoin de quoi que ce soit pendant votre séjour.\n\nProfitez bien de votre séjour !\n\nL\'équipe',
      trigger: 'on_checkin',
      delay: 0,
      active: true
    },
    {
      id: 5,
      name: 'Au revoir et avis',
      subject: 'Merci pour votre séjour - Votre avis compte !',
      body: 'Bonjour {{guestName}},\n\nNous espérons que vous avez passé un excellent séjour à {{propertyName}} !\n\nVotre avis est très important pour nous. Pourriez-vous prendre quelques minutes pour partager votre expérience ?\n\nNous serions ravis de vous accueillir à nouveau lors d\'un prochain séjour.\n\nÀ bientôt,\nL\'équipe',
      trigger: 'after_checkout',
      delay: 1,
      active: true
    }
  ]);

  const [emailHistory, setEmailHistory] = useState([
    {
      id: 1,
      reservationId: 1,
      guestName: 'Martin Dupont',
      guestEmail: 'martin.dupont@email.com',
      subject: 'Merci pour votre réservation chez Villa Mer',
      template: 'Confirmation de réservation',
      sentDate: '2025-09-28T10:30:00',
      status: 'sent'
    },
    {
      id: 2,
      reservationId: 2,
      guestName: 'Sophie Laurent',
      guestEmail: 'sophie.laurent@email.com',
      subject: 'Merci pour votre réservation chez Appartement Centre',
      template: 'Confirmation de réservation',
      sentDate: '2025-09-30T14:20:00',
      status: 'sent'
    }
  ]);

  const [newReservation, setNewReservation] = useState({
    propertyId: '',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    checkIn: '',
    checkOut: '',
    numberOfGuests: 1,
    totalPrice: 0,
    status: 'confirmed',
    source: 'manual'
  });

  const calculateOccupancyRate = (propertyId) => {
    const seasonStart = new Date(new Date().getFullYear(), 3, 1);
    const seasonEnd = new Date(new Date().getFullYear(), 9, 30);
    const totalDays = Math.ceil((seasonEnd - seasonStart) / (1000 * 60 * 60 * 24)) + 1;
    
    const propertyReservations = reservations.filter(r => r.propertyId === propertyId);
    
    let occupiedDays = 0;
    propertyReservations.forEach(res => {
      const checkIn = new Date(res.checkIn);
      const checkOut = new Date(res.checkOut);
      
      const effectiveStart = checkIn < seasonStart ? seasonStart : checkIn;
      const effectiveEnd = checkOut > seasonEnd ? seasonEnd : checkOut;
      
      if (effectiveStart <= seasonEnd && effectiveEnd >= seasonStart) {
        const days = Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
        occupiedDays += days;
      }
    });
    
    return Math.round((occupiedDays / totalDays) * 100);
  };

  const calculateRevenue = (propertyId, startDate, endDate) => {
    const propertyReservations = reservations.filter(r => {
      if (propertyId !== 'all' && r.propertyId !== propertyId) return false;
      const resStart = new Date(r.checkIn);
      const resEnd = new Date(r.checkOut);
      return (resStart >= startDate && resStart <= endDate) || 
             (resEnd >= startDate && resEnd <= endDate);
    });
    
    return propertyReservations.reduce((sum, res) => sum + res.totalPrice, 0);
  };

  const menuItems = [
    { id: 'planning', icon: Calendar, label: 'Planning' },
    { id: 'taches', icon: CheckSquare, label: 'Tâches' },
    { id: 'logements', icon: Home, label: 'Logements' },
    { id: 'clients', icon: Users, label: 'Clients' },
    { id: 'statistiques', icon: BarChart3, label: 'Statistiques' },
    { id: 'emails', icon: Mail, label: 'Emails' }
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const days = [];
    
    const firstDayOfWeek = firstDay.getDay();
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1));
    
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    
    return days;
  };

  const getWeekDays = (date) => {
    const days = [];
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    
    return days;
  };

  const isDateInRange = (date, checkIn, checkOut) => {
    const d = new Date(date);
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    d.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    return d >= start && d <= end;
  };

  const getReservationsForDate = (date) => {
    return reservations.filter(res => {
      if (selectedProperty !== 'all' && res.propertyId !== selectedProperty) {
        return false;
      }
      return isDateInRange(date, res.checkIn, res.checkOut);
    });
  };

  const handleAddReservation = () => {
    if (!newReservation.propertyId || !newReservation.guestName || 
        !newReservation.checkIn || !newReservation.checkOut) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    const property = logements.find(l => l.id === newReservation.propertyId);
    
    setReservations([
      ...reservations,
      {
        id: Date.now(),
        ...newReservation,
        propertyName: property.name
      }
    ]);
    
    setNewReservation({
      propertyId: '',
      guestName: '',
      guestEmail: '',
      guestPhone: '',
      checkIn: '',
      checkOut: '',
      numberOfGuests: 1,
      totalPrice: 0,
      status: 'confirmed',
      source: 'manual'
    });
    
    setShowAddModal(false);
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else {
      newDate.setDate(newDate.getDate() + (direction * 7));
    }
    setCurrentDate(newDate);
  };

  const formatMonthYear = (date) => {
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  const days = view === 'month' ? getDaysInMonth(currentDate) : getWeekDays(currentDate);
  const weekDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Sidebar */}
      <div className="w-20 bg-white shadow-lg flex flex-col items-center py-6 gap-2">
        <div className="mb-8">
          <Home className="w-8 h-8 text-indigo-600" />
        </div>
        
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all group relative ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:bg-gray-100 hover:text-indigo-600'
              }`}
              title={item.label}
            >
              <Icon className="w-6 h-6" />
              <span className="absolute left-full ml-4 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        {activeModule === 'planning' && (
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-8 h-8 text-indigo-600" />
                  <h1 className="text-3xl font-bold text-gray-800">Planning</h1>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  <Plus className="w-5 h-5" />
                  Nouvelle réservation
                </button>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setView('week')}
                    className={`px-4 py-2 rounded-lg transition ${
                      view === 'week' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
                    }`}
                  >
                    Semaine
                  </button>
                  <button
                    onClick={() => setView('month')}
                    className={`px-4 py-2 rounded-lg transition ${
                      view === 'month' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
                    }`}
                  >
                    Mois
                  </button>
                </div>

                <select
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="all">Toutes les propriétés</option>
                  {logements.map(prop => (
                    <option key={prop.id} value={prop.id}>{prop.name}</option>
                  ))}
                </select>

                <div className="flex items-center gap-3 ml-auto">
                  <button
                    onClick={() => navigateDate(-1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-lg font-semibold text-gray-700 min-w-[200px] text-center capitalize">
                    {formatMonthYear(currentDate)}
                  </span>
                  <button
                    onClick={() => navigateDate(1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="grid grid-cols-7 gap-2 mb-2">
                {weekDays.map(day => (
                  <div key={day} className="text-center font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  const isCurrentMonth = day.getMonth() === currentDate.getMonth();
                  const isToday = day.toDateString() === new Date().toDateString();
                  const dayReservations = getReservationsForDate(day);

                  return (
                    <div
                      key={index}
                      className={`min-h-[120px] border rounded-lg p-2 ${
                        isCurrentMonth ? 'bg-white' : 'bg-gray-50'
                      } ${isToday ? 'ring-2 ring-indigo-500' : 'border-gray-200'}`}
                    >
                      <div className={`text-sm font-semibold mb-2 ${
                        isCurrentMonth ? 'text-gray-800' : 'text-gray-400'
                      }`}>
                        {day.getDate()}
                      </div>
                      
                      {dayReservations.map(res => (
                        <div
                          key={res.id}
                          className={`text-xs p-1 mb-1 rounded cursor-pointer hover:shadow-md transition ${
                            res.source === 'airbnb' 
                              ? 'bg-pink-100 text-pink-800 border border-pink-300' 
                              : 'bg-blue-100 text-blue-800 border border-blue-300'
                          }`}
                          title={`${res.guestName} - ${res.propertyName}\n${res.numberOfGuests} personne(s)\n${res.totalPrice}€`}
                        >
                          <div className="font-semibold truncate">{res.guestName}</div>
                          <div className="truncate text-[10px]">{res.propertyName}</div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-xl shadow-lg p-4 mt-6 flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-pink-100 border border-pink-300 rounded"></div>
                <span className="text-sm text-gray-600">Airbnb</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
                <span className="text-sm text-gray-600">Manuel</span>
              </div>
            </div>
          </div>
        )}

        {activeModule === 'taches' && <TachesModule reservations={reservations} logements={logements} />}
        {activeModule === 'logements' && <LogementsModule logements={logements} setLogements={setLogements} calculateOccupancyRate={calculateOccupancyRate} />}
        {activeModule === 'clients' && <ClientsModule reservations={reservations} setReservations={setReservations} clientNotes={clientNotes} setClientNotes={setClientNotes} />}
        {activeModule === 'statistiques' && <StatistiquesModule reservations={reservations} logements={logements} calculateRevenue={calculateRevenue} calculateOccupancyRate={calculateOccupancyRate} />}
        {activeModule === 'emails' && <EmailsModule reservations={reservations} logements={logements} clientNotes={clientNotes} emailTemplates={emailTemplates} setEmailTemplates={setEmailTemplates} emailHistory={emailHistory} setEmailHistory={setEmailHistory} />}
      </div>

      {/* Add Reservation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nouvelle réservation</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Propriété *</label>
                <select 
                  value={newReservation.propertyId} 
                  onChange={(e) => setNewReservation({...newReservation, propertyId: e.target.value})} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Sélectionner...</option>
                  {logements.map(prop => (
                    <option key={prop.id} value={prop.id}>{prop.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom du client *</label>
                <input 
                  type="text" 
                  value={newReservation.guestName} 
                  onChange={(e) => setNewReservation({...newReservation, guestName: e.target.value})} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                  placeholder="Ex: Jean Dupont" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    value={newReservation.guestEmail} 
                    onChange={(e) => setNewReservation({...newReservation, guestEmail: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                    placeholder="client@email.com" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    value={newReservation.guestPhone} 
                    onChange={(e) => setNewReservation({...newReservation, guestPhone: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                    placeholder="+33 6 12 34 56 78" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Check-in *</label>
                  <input 
                    type="date" 
                    value={newReservation.checkIn} 
                    onChange={(e) => setNewReservation({...newReservation, checkIn: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Check-out *</label>
                  <input 
                    type="date" 
                    value={newReservation.checkOut} 
                    onChange={(e) => setNewReservation({...newReservation, checkOut: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre de personnes</label>
                  <input 
                    type="number" 
                    min="1"
                    value={newReservation.numberOfGuests} 
                    onChange={(e) => setNewReservation({...newReservation, numberOfGuests: parseInt(e.target.value) || 1})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Prix total (€)</label>
                  <input 
                    type="number" 
                    min="0"
                    value={newReservation.totalPrice} 
                    onChange={(e) => setNewReservation({...newReservation, totalPrice: parseFloat(e.target.value) || 0})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                <select 
                  value={newReservation.status} 
                  onChange={(e) => setNewReservation({...newReservation, status: e.target.value})} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="confirmed">Confirmée</option>
                  <option value="pending">En attente</option>
                  <option value="cancelled">Annulée</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowAddModal(false)} 
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button 
                onClick={handleAddReservation} 
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Module Tâches (identique au précédent)
const TachesModule = ({ reservations, logements }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('day'); // 'day', 'week', 'month'
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [manualTasks, setManualTasks] = useState([]);
  
  const [newTask, setNewTask] = useState({
    type: 'intervention',
    time: '10:00',
    propertyName: '',
    guestName: '',
    date: new Date().toISOString().split('T')[0],
    assignedTo: '',
    notes: ''
  });
  
  const generateTasks = () => {
    const tasks = [];
    
    reservations.forEach(res => {
      const checkInDate = new Date(res.checkIn);
      const checkOutDate = new Date(res.checkOut);
      
      // Check-in automatique à 16h00 le jour d'arrivée
      tasks.push({
        id: 'checkin-' + res.id,
        type: 'check-in',
        time: '16:00',
        propertyName: res.propertyName,
        guestName: res.guestName,
        date: checkInDate,
        status: 'pending',
        assignedTo: '',
        notes: '',
        isAuto: true
      });
      
      // Check-out automatique à 10h00 le jour de départ
      tasks.push({
        id: 'checkout-' + res.id,
        type: 'check-out',
        time: '10:00',
        propertyName: res.propertyName,
        guestName: res.guestName,
        date: checkOutDate,
        status: 'pending',
        assignedTo: '',
        notes: '',
        isAuto: true
      });
      
      // Ménage automatique à 10h00 le jour de départ (après check-out)
      tasks.push({
        id: 'menage-' + res.id,
        type: 'menage',
        time: '10:00',
        propertyName: res.propertyName,
        guestName: res.guestName,
        date: checkOutDate,
        status: 'pending',
        assignedTo: '',
        notes: '',
        isAuto: true
      });
    });
    
    const allTasksCombined = tasks.concat(manualTasks);
    
    return allTasksCombined.sort((a, b) => {
      const dateCompare = a.date - b.date;
      if (dateCompare !== 0) return dateCompare;
      return a.time.localeCompare(b.time);
    });
  };
  
  const allTasks = generateTasks();
  
  const handleAddTask = () => {
    if (!newTask.propertyName || !newTask.time || !newTask.date) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }
    
    const task = {
      id: 'manual-' + Date.now(),
      type: newTask.type,
      time: newTask.time,
      propertyName: newTask.propertyName,
      guestName: newTask.guestName,
      date: new Date(newTask.date),
      status: 'pending',
      assignedTo: newTask.assignedTo,
      notes: newTask.notes,
      isAuto: false
    };
    
    setManualTasks(manualTasks.concat([task]));
    setNewTask({
      type: 'intervention',
      time: '10:00',
      propertyName: '',
      guestName: '',
      date: new Date().toISOString().split('T')[0],
      assignedTo: '',
      notes: ''
    });
    setShowAddModal(false);
  };
  
  const handleEditTask = (task) => {
    setEditingTask({
      id: task.id,
      type: task.type,
      time: task.time,
      propertyName: task.propertyName,
      guestName: task.guestName,
      date: task.date instanceof Date ? task.date.toISOString().split('T')[0] : task.date,
      assignedTo: task.assignedTo,
      notes: task.notes,
      isAuto: task.isAuto
    });
    setShowEditModal(true);
  };
  
  const handleUpdateTask = () => {
    if (!editingTask.propertyName || !editingTask.time || !editingTask.date) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }
    
    const updatedTask = {
      id: editingTask.id,
      type: editingTask.type,
      time: editingTask.time,
      propertyName: editingTask.propertyName,
      guestName: editingTask.guestName,
      date: new Date(editingTask.date),
      assignedTo: editingTask.assignedTo,
      notes: editingTask.notes,
      isAuto: editingTask.isAuto
    };
    
    const updatedTasks = manualTasks.map(task => 
      task.id === editingTask.id ? updatedTask : task
    );
    setManualTasks(updatedTasks);
    setShowEditModal(false);
    setEditingTask(null);
  };
  
  const handleDeleteTask = (taskId) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette tâche ?')) {
      setManualTasks(manualTasks.filter(task => task.id !== taskId));
      setShowEditModal(false);
      setEditingTask(null);
    }
  };

  const getTasksForDate = (date) => {
    return allTasks.filter(task => {
      const taskDate = new Date(task.date);
      return taskDate.toDateString() === date.toDateString();
    });
  };
  
  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };
  
  const getTaskIcon = (type) => {
    if (type === 'check-in') return <LogIn className="w-5 h-5" />;
    if (type === 'check-out') return <LogOut className="w-5 h-5" />;
    if (type === 'menage') return <Sparkles className="w-5 h-5" />;
    if (type === 'intervention') return <Wrench className="w-5 h-5" />;
    return <CheckSquare className="w-5 h-5" />;
  };
  
  const getTaskColor = (type) => {
    if (type === 'check-in') return 'bg-green-100 text-green-800 border-green-300';
    if (type === 'check-out') return 'bg-orange-100 text-orange-800 border-orange-300';
    if (type === 'menage') return 'bg-purple-100 text-purple-800 border-purple-300';
    if (type === 'intervention') return 'bg-red-100 text-red-800 border-red-300';
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };
  
  const getTaskLabel = (type) => {
    if (type === 'check-in') return 'Check-in';
    if (type === 'check-out') return 'Check-out';
    if (type === 'menage') return 'Ménage';
    if (type === 'intervention') return 'Intervention';
    return type;
  };
  
  const navigateDate = (direction) => {
    const newDate = new Date(selectedDate);
    if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() + direction);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    }
    setSelectedDate(newDate);
  };
  
  const getWeekDays = () => {
    const days = [];
    const startOfWeek = new Date(selectedDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      days.push(currentDay);
    }
    
    return days;
  };
  
  const getMonthDays = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const days = [];
    
    const firstDayOfWeek = firstDay.getDay();
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1));
    
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    
    return days;
  };
  
  const formatDateHeader = () => {
    if (viewMode === 'day') {
      return formatDate(selectedDate);
    } else if (viewMode === 'week') {
      const weekDays = getWeekDays();
      const start = weekDays[0].toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
      const end = weekDays[6].toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
      return `Semaine du ${start} au ${end}`;
    } else {
      return selectedDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    }
  };
  
  const todayTasks = getTasksForDate(selectedDate);
  
  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };
  
  const next7Days = getNext7Days();
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <CheckSquare className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Tâches</h1>
          </div>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            Nouvelle tâche
          </button>
        </div>

        <div className="flex flex-wrap gap-4 items-center mb-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('day')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'day' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Jour
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'week' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'month' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Mois
            </button>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button onClick={() => navigateDate(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-lg font-semibold text-gray-700 min-w-[250px] text-center capitalize">
              {formatDateHeader()}
            </span>
            <button onClick={() => navigateDate(1)} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {viewMode === 'day' && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {next7Days.map((date, index) => {
              const isSelected = date.toDateString() === selectedDate.toDateString();
              const isToday = date.toDateString() === new Date().toDateString();
              const tasksCount = getTasksForDate(date).length;
              
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`flex-shrink-0 px-4 py-3 rounded-lg border-2 transition min-w-[100px] ${
                    isSelected 
                      ? 'bg-indigo-600 text-white border-indigo-600' 
                      : isToday
                      ? 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-sm font-semibold capitalize">
                    {date.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </div>
                  <div className="text-2xl font-bold">
                    {date.getDate()}
                  </div>
                  {tasksCount > 0 && (
                    <div className={`text-xs mt-1 ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                      {tasksCount} tâche{tasksCount > 1 ? 's' : ''}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Vue Jour */}
      {viewMode === 'day' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          {todayTasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Aucune tâche pour cette journée</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayTasks.map(task => (
                <div
                  key={task.id}
                  className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition ${getTaskColor(task.type)}`}
                  onClick={() => handleEditTask(task)}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
                    {getTaskIcon(task.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-lg">{getTaskLabel(task.type)}</span>
                      <span className="text-sm opacity-75">• {task.time}</span>
                    </div>
                    <div className="font-semibold">{task.propertyName}</div>
                    {task.guestName && <div className="text-sm opacity-75">{task.guestName}</div>}
                    {task.assignedTo && (
                      <div className="text-sm font-medium mt-1">
                        👤 Assigné à : {task.assignedTo}
                      </div>
                    )}
                    {task.notes && (
                      <div className="text-xs mt-1 italic opacity-70">
                        📝 {task.notes}
                      </div>
                    )}
                  </div>
                  
                  {!task.isAuto && (
                    <div className="text-xs bg-white px-2 py-1 rounded opacity-60">
                      Manuel
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Vue Semaine */}
      {viewMode === 'week' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-7 gap-2">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
              <div key={day} className="text-center font-semibold text-gray-600 py-2">
                {day}
              </div>
            ))}
            {getWeekDays().map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              const dayTasks = getTasksForDate(day);

              return (
                <div
                  key={index}
                  className={`min-h-[150px] border rounded-lg p-2 ${
                    isToday ? 'ring-2 ring-indigo-500 bg-indigo-50' : 'bg-white border-gray-200'
                  }`}
                >
                  <div className={`text-sm font-semibold mb-2 ${isToday ? 'text-indigo-600' : 'text-gray-800'}`}>
                    {day.getDate()}
                  </div>
                  
                  <div className="space-y-1">
                    {dayTasks.map(task => (
                      <div
                        key={task.id}
                        className={`text-xs p-1 rounded cursor-pointer hover:shadow transition ${getTaskColor(task.type)}`}
                        onClick={() => handleEditTask(task)}
                      >
                        <div className="font-semibold truncate">{task.time}</div>
                        <div className="truncate">{getTaskLabel(task.type)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Vue Mois */}
      {viewMode === 'month' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
              <div key={day} className="text-center font-semibold text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {getMonthDays().map((day, index) => {
              const isCurrentMonth = day.getMonth() === selectedDate.getMonth();
              const isToday = day.toDateString() === new Date().toDateString();
              const dayTasks = getTasksForDate(day);

              return (
                <div
                  key={index}
                  className={`min-h-[100px] border rounded-lg p-2 ${
                    isCurrentMonth ? 'bg-white' : 'bg-gray-50'
                  } ${isToday ? 'ring-2 ring-indigo-500' : 'border-gray-200'}`}
                >
                  <div className={`text-sm font-semibold mb-1 ${
                    isCurrentMonth ? 'text-gray-800' : 'text-gray-400'
                  }`}>
                    {day.getDate()}
                  </div>
                  
                  <div className="space-y-1">
                    {dayTasks.slice(0, 3).map(task => (
                      <div
                        key={task.id}
                        className={`text-xs p-1 rounded cursor-pointer hover:shadow transition ${getTaskColor(task.type)}`}
                        onClick={() => handleEditTask(task)}
                      >
                        <div className="truncate font-semibold">{task.time}</div>
                      </div>
                    ))}
                    {dayTasks.length > 3 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{dayTasks.length - 3} autre{dayTasks.length - 3 > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-lg p-4 mt-6 flex gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
          <span className="text-sm text-gray-600">Check-in</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
          <span className="text-sm text-gray-600">Check-out</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-100 border border-purple-300 rounded"></div>
          <span className="text-sm text-gray-600">Ménage</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
          <span className="text-sm text-gray-600">Intervention</span>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nouvelle tâche</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                <select value={newTask.type} onChange={(e) => setNewTask({...newTask, type: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                  <option value="intervention">Intervention</option>
                  <option value="check-in">Check-in</option>
                  <option value="check-out">Check-out</option>
                  <option value="menage">Ménage</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Heure</label>
                <input type="time" value={newTask.time} onChange={(e) => setNewTask({...newTask, time: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Propriété</label>
                <select value={newTask.propertyName} onChange={(e) => setNewTask({...newTask, propertyName: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                  <option value="">Sélectionner...</option>
                  {logements.map(prop => (
                    <option key={prop.id} value={prop.name}>{prop.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input type="date" value={newTask.date} onChange={(e) => setNewTask({...newTask, date: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Client</label>
                <input type="text" value={newTask.guestName} onChange={(e) => setNewTask({...newTask, guestName: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assigné à</label>
                <input type="text" value={newTask.assignedTo} onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <textarea value={newTask.notes} onChange={(e) => setNewTask({...newTask, notes: e.target.value})} className="w-full px-4 py-2 border rounded-lg h-20" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Annuler</button>
              <button onClick={handleAddTask} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg">Ajouter</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Modifier la tâche</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                <select value={editingTask.type} onChange={(e) => setEditingTask({...editingTask, type: e.target.value})} className="w-full px-4 py-2 border rounded-lg" disabled={editingTask.isAuto}>
                  <option value="intervention">Intervention</option>
                  <option value="check-in">Check-in</option>
                  <option value="check-out">Check-out</option>
                  <option value="menage">Ménage</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Heure</label>
                <input type="time" value={editingTask.time} onChange={(e) => setEditingTask({...editingTask, time: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Propriété</label>
                <select value={editingTask.propertyName} onChange={(e) => setEditingTask({...editingTask, propertyName: e.target.value})} className="w-full px-4 py-2 border rounded-lg" disabled={editingTask.isAuto}>
                  <option value="">Sélectionner...</option>
                  {logements.map(prop => (
                    <option key={prop.id} value={prop.name}>{prop.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input type="date" value={editingTask.date} onChange={(e) => setEditingTask({...editingTask, date: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Client</label>
                <input type="text" value={editingTask.guestName || ''} onChange={(e) => setEditingTask({...editingTask, guestName: e.target.value})} className="w-full px-4 py-2 border rounded-lg" disabled={editingTask.isAuto} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assigné à</label>
                <input type="text" value={editingTask.assignedTo} onChange={(e) => setEditingTask({...editingTask, assignedTo: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <textarea value={editingTask.notes} onChange={(e) => setEditingTask({...editingTask, notes: e.target.value})} className="w-full px-4 py-2 border rounded-lg h-20" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {!editingTask.isAuto && (
                <button onClick={() => handleDeleteTask(editingTask.id)} className="px-4 py-2 bg-red-600 text-white rounded-lg">Supprimer</button>
              )}
              <div className="flex-1"></div>
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded-lg">Annuler</button>
              <button onClick={handleUpdateTask} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Module Logements (identique au précédent)
const LogementsModule = ({ logements, setLogements, calculateOccupancyRate }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingLogement, setEditingLogement] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [newLogement, setNewLogement] = useState({
    name: '',
    address: '',
    capacity: 2,
    bedrooms: 1,
    bathrooms: 1,
    surface: 50,
    owner: '',
    ownerContact: '',
    features: '',
    notes: '',
    pricePerNight: 100
  });

  const handleAddLogement = () => {
    if (!newLogement.name || !newLogement.address || !newLogement.owner) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }
    const newId = 'logement-' + Date.now();
    const newLog = {
      id: newId,
      ...newLogement
    };
    setLogements([...logements, newLog]);
    setNewLogement({ 
      name: '', 
      address: '', 
      capacity: 2, 
      bedrooms: 1, 
      bathrooms: 1, 
      surface: 50, 
      owner: '', 
      ownerContact: '', 
      features: '', 
      notes: '',
      pricePerNight: 100
    });
    setShowAddModal(false);
  };

  const handleEditLogement = (logement) => {
    setEditingLogement({...logement});
    setShowEditModal(true);
  };

  const handleUpdateLogement = () => {
    if (!editingLogement.name || !editingLogement.address || !editingLogement.owner) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }
    setLogements(logements.map(l => l.id === editingLogement.id ? editingLogement : l));
    setShowEditModal(false);
    setEditingLogement(null);
  };

  const handleDeleteLogement = (logementId) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce logement ?')) {
      setLogements(logements.filter(l => l.id !== logementId));
      setShowEditModal(false);
      setEditingLogement(null);
    }
  };

  const filteredLogements = logements.filter(logement => {
    const searchLower = searchQuery.toLowerCase();
    return logement.name.toLowerCase().includes(searchLower) ||
           logement.address.toLowerCase().includes(searchLower) ||
           logement.owner.toLowerCase().includes(searchLower);
  });

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Home className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Logements</h1>
          </div>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            <Plus className="w-5 h-5" />
            Nouveau logement
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Rechercher un logement..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLogements.map(logement => {
          const occupancyRate = calculateOccupancyRate(logement.id);
          return (
            <div key={logement.id} onClick={() => handleEditLogement(logement)} className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🏠</span>
                    <h3 className="font-bold text-xl text-gray-800">{logement.name}</h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-indigo-600">{occupancyRate}%</div>
                  <div className="text-xs text-gray-500">Taux occupation</div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span className="truncate">{logement.address}</span>
                </div>
                <div className="flex gap-4 text-xs bg-gray-50 p-2 rounded">
                  <span>👥 {logement.capacity} pers.</span>
                  <span>🛏️ {logement.bedrooms} ch.</span>
                  <span>🚿 {logement.bathrooms} sdb</span>
                  <span>📐 {logement.surface}m²</span>
                </div>
                {logement.pricePerNight && (
                  <div className="flex items-center gap-2 pt-2">
                    <span className="font-semibold text-indigo-600">{logement.pricePerNight}€</span>
                    <span className="text-xs text-gray-500">/ nuit</span>
                  </div>
                )}
                <div className="pt-2 border-t">
                  <div className="font-semibold text-gray-700">Propriétaire: {logement.owner}</div>
                  {logement.ownerContact && <div className="text-xs">📱 {logement.ownerContact}</div>}
                </div>
                {logement.features && <div className="pt-2 border-t"><div className="text-xs text-gray-500">✨ {logement.features}</div></div>}
                {logement.notes && <div className="pt-2 border-t"><p className="text-xs italic text-gray-500 line-clamp-2">📝 {logement.notes}</p></div>}
              </div>
            </div>
          );
        })}
      </div>

      {filteredLogements.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Aucun logement trouvé</p>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 my-8">
            <h2 className="text-2xl font-bold mb-4">Nouveau logement</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Nom *</label><input type="text" value={newLogement.name} onChange={(e) => setNewLogement({...newLogement, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Villa Mer" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Adresse *</label><input type="text" value={newLogement.address} onChange={(e) => setNewLogement({...newLogement, address: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="15 Avenue de la Plage" /></div>
              <div><label className="block text-sm font-semibold mb-2">Capacité</label><input type="number" value={newLogement.capacity} onChange={(e) => setNewLogement({...newLogement, capacity: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Chambres</label><input type="number" value={newLogement.bedrooms} onChange={(e) => setNewLogement({...newLogement, bedrooms: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Salles de bain</label><input type="number" value={newLogement.bathrooms} onChange={(e) => setNewLogement({...newLogement, bathrooms: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Surface (m²)</label><input type="number" value={newLogement.surface} onChange={(e) => setNewLogement({...newLogement, surface: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Prix par nuit (€)</label><input type="number" value={newLogement.pricePerNight} onChange={(e) => setNewLogement({...newLogement, pricePerNight: parseFloat(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Propriétaire *</label><input type="text" value={newLogement.owner} onChange={(e) => setNewLogement({...newLogement, owner: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Contact</label><input type="tel" value={newLogement.ownerContact} onChange={(e) => setNewLogement({...newLogement, ownerContact: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Équipements</label><input type="text" value={newLogement.features} onChange={(e) => setNewLogement({...newLogement, features: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Notes</label><textarea value={newLogement.notes} onChange={(e) => setNewLogement({...newLogement, notes: e.target.value})} className="w-full px-4 py-2 border rounded-lg h-20" /></div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Annuler</button>
              <button onClick={handleAddLogement} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg">Ajouter</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingLogement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 my-8">
            <h2 className="text-2xl font-bold mb-4">Modifier le logement</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Nom *</label><input type="text" value={editingLogement.name} onChange={(e) => setEditingLogement({...editingLogement, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Adresse *</label><input type="text" value={editingLogement.address} onChange={(e) => setEditingLogement({...editingLogement, address: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Capacité</label><input type="number" value={editingLogement.capacity} onChange={(e) => setEditingLogement({...editingLogement, capacity: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Chambres</label><input type="number" value={editingLogement.bedrooms} onChange={(e) => setEditingLogement({...editingLogement, bedrooms: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Salles de bain</label><input type="number" value={editingLogement.bathrooms} onChange={(e) => setEditingLogement({...editingLogement, bathrooms: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Surface (m²)</label><input type="number" value={editingLogement.surface} onChange={(e) => setEditingLogement({...editingLogement, surface: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Prix par nuit (€)</label><input type="number" value={editingLogement.pricePerNight || 0} onChange={(e) => setEditingLogement({...editingLogement, pricePerNight: parseFloat(e.target.value) || 0})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Propriétaire *</label><input type="text" value={editingLogement.owner} onChange={(e) => setEditingLogement({...editingLogement, owner: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-semibold mb-2">Contact</label><input type="tel" value={editingLogement.ownerContact} onChange={(e) => setEditingLogement({...editingLogement, ownerContact: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Équipements</label><input type="text" value={editingLogement.features} onChange={(e) => setEditingLogement({...editingLogement, features: e.target.value})} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-sm font-semibold mb-2">Notes</label><textarea value={editingLogement.notes} onChange={(e) => setEditingLogement({...editingLogement, notes: e.target.value})} className="w-full px-4 py-2 border rounded-lg h-20" /></div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => handleDeleteLogement(editingLogement.id)} className="px-4 py-2 bg-red-600 text-white rounded-lg">Supprimer</button>
              <div className="flex-1"></div>
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded-lg">Annuler</button>
              <button onClick={handleUpdateLogement} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// NOUVEAU MODULE: Clients
const ClientsModule = ({ reservations, setReservations, clientNotes, setClientNotes }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showClientDetail, setShowClientDetail] = useState(false);
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [showEditClientModal, setShowEditClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [editingNotes, setEditingNotes] = useState(false);
  const [tempNotes, setTempNotes] = useState('');
  
  const [manualClients, setManualClients] = useState([
    {
      id: 'manual-1',
      name: 'Pierre Rousseau',
      email: 'pierre.rousseau@email.com',
      phone: '+33 6 45 67 89 01',
      address: '10 Rue de la République, 75001 Paris',
      notes: 'Client VIP, préfère les logements avec vue',
      clientType: 'locataire',
      isManual: true
    }
  ]);

  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
    clientType: 'locataire'
  });

  const [editingClient, setEditingClient] = useState(null);

  // Extraire les clients uniques des réservations et fusionner avec clients manuels
  const getUniqueClients = () => {
    const clientsMap = new Map();
    
    // Ajouter les clients manuels d'abord
    manualClients.forEach(client => {
      const clientKey = client.email || client.id;
      clientsMap.set(clientKey, {
        ...client,
        notes: clientNotes[clientKey] || client.notes || '',
        clientType: client.clientType || 'locataire',
        reservations: []
      });
    });
    
    // Ajouter les clients des réservations
    reservations.forEach(res => {
      const clientKey = res.guestEmail || res.guestName;
      if (!clientsMap.has(clientKey)) {
        clientsMap.set(clientKey, {
          name: res.guestName,
          email: res.guestEmail || '',
          phone: res.guestPhone || '',
          address: '',
          notes: clientNotes[clientKey] || '',
          clientType: 'locataire',
          reservations: [],
          isManual: false
        });
      }
      clientsMap.get(clientKey).reservations.push(res);
    });
    
    return Array.from(clientsMap.values());
  };

  const clients = getUniqueClients();

  const filteredClients = clients.filter(client => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = client.name.toLowerCase().includes(searchLower) ||
           client.email.toLowerCase().includes(searchLower) ||
           (client.phone && client.phone.toLowerCase().includes(searchLower)) ||
           (client.address && client.address.toLowerCase().includes(searchLower));
    
    const matchesType = filterType === 'all' || client.clientType === filterType;
    
    return matchesSearch && matchesType;
  });

  const handleClientClick = (client) => {
    setSelectedClient(client);
    setTempNotes(client.notes);
    setEditingNotes(false);
    setShowClientDetail(true);
  };

  const handleAddClient = () => {
    if (!newClient.name || !newClient.email) {
      alert('Veuillez remplir le nom et l\'email');
      return;
    }

    const client = {
      id: 'manual-' + Date.now(),
      name: newClient.name,
      email: newClient.email,
      phone: newClient.phone,
      address: newClient.address,
      notes: newClient.notes,
      clientType: newClient.clientType,
      isManual: true
    };

    setManualClients([...manualClients, client]);
    
    if (client.notes) {
      setClientNotes({
        ...clientNotes,
        [client.email]: client.notes
      });
    }

    setNewClient({
      name: '',
      email: '',
      phone: '',
      address: '',
      notes: '',
      clientType: 'locataire'
    });
    
    setShowAddClientModal(false);
  };

  const handleEditClient = () => {
    if (!editingClient.name || !editingClient.email) {
      alert('Veuillez remplir le nom et l\'email');
      return;
    }

    // Si c'est un client manuel, mettre à jour dans manualClients
    if (editingClient.isManual) {
      setManualClients(manualClients.map(c => 
        c.id === editingClient.id ? {
          ...editingClient,
          isManual: true
        } : c
      ));
    } else {
      // Si c'est un client venant d'une réservation, mettre à jour les réservations
      setReservations(reservations.map(res => 
        (res.guestEmail === selectedClient.email || res.guestName === selectedClient.name)
          ? {
              ...res,
              guestName: editingClient.name,
              guestEmail: editingClient.email,
              guestPhone: editingClient.phone
            }
          : res
      ));
    }

    // Mettre à jour les notes
    const oldKey = selectedClient.email || selectedClient.name;
    const newKey = editingClient.email;
    
    if (oldKey !== newKey && clientNotes[oldKey]) {
      const newNotes = { ...clientNotes };
      newNotes[newKey] = newNotes[oldKey];
      delete newNotes[oldKey];
      setClientNotes(newNotes);
    } else {
      setClientNotes({
        ...clientNotes,
        [newKey]: editingClient.notes
      });
    }

    setSelectedClient(editingClient);
    setShowEditClientModal(false);
    setEditingClient(null);
  };

  const handleDeleteClient = () => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce client ?')) {
      return;
    }

    if (selectedClient.isManual) {
      setManualClients(manualClients.filter(c => c.id !== selectedClient.id));
    }

    // Supprimer les notes
    const clientKey = selectedClient.email || selectedClient.name;
    const newNotes = { ...clientNotes };
    delete newNotes[clientKey];
    setClientNotes(newNotes);

    setShowClientDetail(false);
    setShowEditClientModal(false);
    setSelectedClient(null);
  };

  const handleSaveNotes = () => {
    const clientKey = selectedClient.email || selectedClient.name;
    setClientNotes({
      ...clientNotes,
      [clientKey]: tempNotes
    });
    setSelectedClient({
      ...selectedClient,
      notes: tempNotes
    });
    setEditingNotes(false);
  };

  const calculateTotalSpent = (clientReservations) => {
    return clientReservations.reduce((sum, res) => sum + (res.totalPrice || 0), 0);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Clients</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              {clients.length} client{clients.length > 1 ? 's' : ''}
            </div>
            <button
              onClick={() => setShowAddClientModal(true)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <Plus className="w-5 h-5" />
              Nouveau client
            </button>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Rechercher un client..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
          />
        </div>
        
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterType === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Tous ({clients.length})
          </button>
          <button
            onClick={() => setFilterType('locataire')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterType === 'locataire'
                ? 'bg-blue-600 text-white'
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
            }`}
          >
            🔑 Locataires ({clients.filter(c => c.clientType === 'locataire').length})
          </button>
          <button
            onClick={() => setFilterType('propriétaire')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterType === 'propriétaire'
                ? 'bg-orange-600 text-white'
                : 'bg-orange-50 text-orange-600 hover:bg-orange-100'
            }`}
          >
            🏠 Propriétaires ({clients.filter(c => c.clientType === 'propriétaire').length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.map((client, index) => (
          <div 
            key={index}
            onClick={() => handleClientClick(client)}
            className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg text-gray-800 truncate">
                    {client.name}
                  </h3>
                  {client.isManual && (
                    <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">
                      Manuel
                    </span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    client.clientType === 'propriétaire' 
                      ? 'bg-orange-100 text-orange-600' 
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {client.clientType === 'propriétaire' ? '🏠 Propriétaire' : '🔑 Locataire'}
                  </span>
                </div>
                {client.email && (
                  <div className="text-sm text-gray-600 truncate mb-1">
                    📧 {client.email}
                  </div>
                )}
                {client.phone && (
                  <div className="text-sm text-gray-600 truncate mb-1">
                    📱 {client.phone}
                  </div>
                )}
                {client.address && (
                  <div className="text-sm text-gray-600 truncate mb-2">
                    📍 {client.address}
                  </div>
                )}
                {client.notes && (
                  <div className="text-xs text-gray-500 italic truncate mb-2 bg-yellow-50 p-2 rounded">
                    📝 {client.notes}
                  </div>
                )}
                <div className="flex items-center gap-4 text-xs text-gray-500 pt-2 border-t">
                  <span>{client.reservations.length} réservation{client.reservations.length > 1 ? 's' : ''}</span>
                  {client.reservations.length > 0 && (
                    <span className="font-semibold text-indigo-600">
                      {calculateTotalSpent(client.reservations)}€
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Aucun client trouvé</p>
        </div>
      )}

      {/* Modal détail client */}
      {showClientDetail && selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
                  <Users className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold text-gray-800">{selectedClient.name}</h2>
                    {selectedClient.isManual && (
                      <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                        Manuel
                      </span>
                    )}
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      selectedClient.clientType === 'propriétaire' 
                        ? 'bg-orange-100 text-orange-600' 
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {selectedClient.clientType === 'propriétaire' ? '🏠 Propriétaire' : '🔑 Locataire'}
                    </span>
                  </div>
                  {selectedClient.email && (
                    <div className="text-gray-600 mt-1">📧 {selectedClient.email}</div>
                  )}
                  {selectedClient.phone && (
                    <div className="text-gray-600">📱 {selectedClient.phone}</div>
                  )}
                  {selectedClient.address && (
                    <div className="text-gray-600">📍 {selectedClient.address}</div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingClient({...selectedClient});
                    setShowEditClientModal(true);
                  }}
                  className="p-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition"
                  title="Modifier"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
                {selectedClient.isManual && (
                  <button
                    onClick={handleDeleteClient}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    title="Supprimer"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {selectedClient.reservations.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Réservations</div>
                  <div className="text-2xl font-bold text-indigo-600">
                    {selectedClient.reservations.length}
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Total dépensé</div>
                  <div className="text-2xl font-bold text-green-600">
                    {calculateTotalSpent(selectedClient.reservations)}€
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Moy. par séjour</div>
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.round(calculateTotalSpent(selectedClient.reservations) / selectedClient.reservations.length)}€
                  </div>
                </div>
              </div>
            )}

            {/* Section Notes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  📝 Notes sur le client
                </h3>
                {!editingNotes ? (
                  <button
                    onClick={() => setEditingNotes(true)}
                    className="text-sm px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    Modifier
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setTempNotes(selectedClient.notes);
                        setEditingNotes(false);
                      }}
                      className="text-sm px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleSaveNotes}
                      className="text-sm px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Enregistrer
                    </button>
                  </div>
                )}
              </div>
              {editingNotes ? (
                <textarea
                  value={tempNotes}
                  onChange={(e) => setTempNotes(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-32"
                  placeholder="Ajoutez des notes sur ce client (préférences, allergies, demandes spéciales...)"
                />
              ) : (
                <div className="text-gray-700 whitespace-pre-wrap">
                  {selectedClient.notes || (
                    <span className="text-gray-400 italic">Aucune note pour ce client. Cliquez sur "Modifier" pour en ajouter.</span>
                  )}
                </div>
              )}
            </div>

            {selectedClient.reservations.length > 0 && (
              <>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Historique des réservations</h3>
                <div className="space-y-3">
                  {selectedClient.reservations.map(res => (
                    <div key={res.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-semibold text-gray-800">{res.propertyName}</div>
                        <div className={`text-xs px-2 py-1 rounded ${
                          res.source === 'airbnb' 
                            ? 'bg-pink-100 text-pink-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {res.source}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 grid grid-cols-2 gap-2">
                        <div>📅 Du {new Date(res.checkIn).toLocaleDateString('fr-FR')}</div>
                        <div>📅 Au {new Date(res.checkOut).toLocaleDateString('fr-FR')}</div>
                        <div>👥 {res.numberOfGuests} personne{res.numberOfGuests > 1 ? 's' : ''}</div>
                        <div className="font-semibold text-indigo-600">💰 {res.totalPrice}€</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowClientDetail(false)} 
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal: Ajouter un client */}
      {showAddClientModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nouveau client</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type de client *</label>
                  <select
                    value={newClient.clientType}
                    onChange={(e) => setNewClient({...newClient, clientType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="locataire">🔑 Locataire</option>
                    <option value="propriétaire">🏠 Propriétaire</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nom complet *</label>
                  <input
                    type="text"
                    value={newClient.name}
                    onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={newClient.email}
                    onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="jean.dupont@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={newClient.phone}
                    onChange={(e) => setNewClient({...newClient, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    value={newClient.address}
                    onChange={(e) => setNewClient({...newClient, address: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="10 Rue de la République, 75001 Paris"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={newClient.notes}
                    onChange={(e) => setNewClient({...newClient, notes: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-24"
                    placeholder="Préférences, allergies, informations importantes..."
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddClientModal(false);
                  setNewClient({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    notes: '',
                    clientType: 'locataire'
                  });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleAddClient}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Modifier un client */}
      {showEditClientModal && editingClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Modifier le client</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type de client *</label>
                  <select
                    value={editingClient.clientType || 'locataire'}
                    onChange={(e) => setEditingClient({...editingClient, clientType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="locataire">🔑 Locataire</option>
                    <option value="propriétaire">🏠 Propriétaire</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nom complet *</label>
                  <input
                    type="text"
                    value={editingClient.name}
                    onChange={(e) => setEditingClient({...editingClient, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={editingClient.email}
                    onChange={(e) => setEditingClient({...editingClient, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={editingClient.phone || ''}
                    onChange={(e) => setEditingClient({...editingClient, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    value={editingClient.address || ''}
                    onChange={(e) => setEditingClient({...editingClient, address: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={editingClient.notes || ''}
                    onChange={(e) => setEditingClient({...editingClient, notes: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-24"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowEditClientModal(false);
                  setEditingClient(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleEditClient}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// NOUVEAU MODULE: Statistiques
const StatistiquesModule = ({ reservations, logements, calculateRevenue, calculateOccupancyRate }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedProperty, setSelectedProperty] = useState('all');

  const getCurrentPeriodDates = () => {
    const now = new Date();
    let start, end;
    
    if (selectedPeriod === 'week') {
      start = new Date(now);
      start.setDate(now.getDate() - now.getDay() + 1);
      end = new Date(start);
      end.setDate(start.getDate() + 6);
    } else if (selectedPeriod === 'month') {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (selectedPeriod === 'year') {
      start = new Date(now.getFullYear(), 0, 1);
      end = new Date(now.getFullYear(), 11, 31);
    }
    
    return { start, end };
  };

  const { start, end } = getCurrentPeriodDates();
  const revenue = calculateRevenue(selectedProperty, start, end);

  const filteredReservations = reservations.filter(res => {
    if (selectedProperty !== 'all' && res.propertyId !== selectedProperty) return false;
    const resStart = new Date(res.checkIn);
    return resStart >= start && resStart <= end;
  });

  const totalNights = filteredReservations.reduce((sum, res) => {
    const checkIn = new Date(res.checkIn);
    const checkOut = new Date(res.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    return sum + nights;
  }, 0);

  const averageStayDuration = filteredReservations.length > 0 
    ? (totalNights / filteredReservations.length).toFixed(1) 
    : 0;

  const averageRevenue = filteredReservations.length > 0
    ? Math.round(revenue / filteredReservations.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Statistiques</h1>
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedPeriod('week')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedPeriod === 'week' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setSelectedPeriod('month')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedPeriod === 'month' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Mois
            </button>
            <button
              onClick={() => setSelectedPeriod('year')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedPeriod === 'year' ? 'bg-white shadow text-indigo-600 font-semibold' : 'text-gray-600'
              }`}
            >
              Année
            </button>
          </div>

          <select
            value={selectedProperty}
            onChange={(e) => setSelectedProperty(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Toutes les propriétés</option>
            {logements.map(prop => (
              <option key={prop.id} value={prop.id}>{prop.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
            <div>
              <div className="text-sm text-gray-600">Revenus</div>
              <div className="text-2xl font-bold text-green-600">{revenue}€</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Réservations</div>
              <div className="text-2xl font-bold text-blue-600">{filteredReservations.length}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-2xl">🌙</span>
            </div>
            <div>
              <div className="text-sm text-gray-600">Nuitées</div>
              <div className="text-2xl font-bold text-purple-600">{totalNights}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <div>
              <div className="text-sm text-gray-600">Durée moyenne</div>
              <div className="text-2xl font-bold text-orange-600">{averageStayDuration} j</div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques par logement */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Performance par logement</h2>
        <div className="space-y-4">
          {logements.map(logement => {
            const logementRevenue = calculateRevenue(logement.id, start, end);
            const logementReservations = reservations.filter(r => 
              r.propertyId === logement.id &&
              new Date(r.checkIn) >= start &&
              new Date(r.checkIn) <= end
            );
            const occupancyRate = calculateOccupancyRate(logement.id);

            return (
              <div key={logement.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-semibold text-gray-800">{logement.name}</div>
                  <div className="text-sm text-gray-600">
                    {logementReservations.length} réservation{logementReservations.length > 1 ? 's' : ''}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600 mb-1">Revenus</div>
                    <div className="font-bold text-green-600">{logementRevenue}€</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Taux d'occupation</div>
                    <div className="font-bold text-indigo-600">{occupancyRate}%</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Revenu moyen</div>
                    <div className="font-bold text-purple-600">
                      {logementReservations.length > 0 
                        ? Math.round(logementRevenue / logementReservations.length) 
                        : 0}€
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all" 
                      style={{ width: `${occupancyRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Réservations récentes */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Réservations récentes</h2>
        <div className="space-y-3">
          {filteredReservations.slice(0, 5).map(res => (
            <div key={res.id} className="flex items-center justify-between border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
              <div className="flex-1">
                <div className="font-semibold text-gray-800">{res.guestName}</div>
                <div className="text-sm text-gray-600">{res.propertyName}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">
                  {new Date(res.checkIn).toLocaleDateString('fr-FR')} - {new Date(res.checkOut).toLocaleDateString('fr-FR')}
                </div>
                <div className="font-bold text-green-600">{res.totalPrice}€</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// NOUVEAU MODULE: Emails
const EmailsModule = ({ reservations, logements, clientNotes, emailTemplates, setEmailTemplates, emailHistory, setEmailHistory }) => {
  const [activeTab, setActiveTab] = useState('templates');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [previewEmail, setPreviewEmail] = useState(null);

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    subject: '',
    body: '',
    trigger: 'after_booking',
    delay: 0,
    active: true
  });

  const triggerLabels = {
    'after_booking': 'Après la réservation',
    'days_after_booking': 'X jours après la réservation',
    'days_before_checkin': 'X jours avant l\'arrivée',
    'on_checkin': 'Le jour de l\'arrivée',
    'after_checkout': 'Après le départ'
  };

  const replaceVariables = (text, reservation) => {
    if (!text || !reservation) return text;
    
    const property = logements.find(l => l.id === reservation.propertyId) || {};
    
    return text
      .replace(/{{guestName}}/g, reservation.guestName || '')
      .replace(/{{propertyName}}/g, reservation.propertyName || '')
      .replace(/{{propertyAddress}}/g, property.address || '')
      .replace(/{{checkIn}}/g, new Date(reservation.checkIn).toLocaleDateString('fr-FR') || '')
      .replace(/{{checkOut}}/g, new Date(reservation.checkOut).toLocaleDateString('fr-FR') || '')
      .replace(/{{numberOfGuests}}/g, reservation.numberOfGuests || '');
  };

  const handleAddTemplate = () => {
    if (!newTemplate.name || !newTemplate.subject || !newTemplate.body) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const template = {
      id: Date.now(),
      ...newTemplate
    };

    setEmailTemplates([...emailTemplates, template]);
    setNewTemplate({
      name: '',
      subject: '',
      body: '',
      trigger: 'after_booking',
      delay: 0,
      active: true
    });
    setShowTemplateModal(false);
  };

  const handleEditTemplate = (template) => {
    setEditingTemplate({...template});
  };

  const handleUpdateTemplate = () => {
    if (!editingTemplate.name || !editingTemplate.subject || !editingTemplate.body) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setEmailTemplates(emailTemplates.map(t => 
      t.id === editingTemplate.id ? editingTemplate : t
    ));
    setEditingTemplate(null);
  };

  const handleDeleteTemplate = (templateId) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce template ?')) {
      setEmailTemplates(emailTemplates.filter(t => t.id !== templateId));
      setEditingTemplate(null);
    }
  };

  const handleToggleTemplate = (templateId) => {
    setEmailTemplates(emailTemplates.map(t => 
      t.id === templateId ? { ...t, active: !t.active } : t
    ));
  };

  const handleSendEmail = (reservation, template) => {
    setSelectedReservation(reservation);
    const subject = replaceVariables(template.subject, reservation);
    const body = replaceVariables(template.body, reservation);
    
    setPreviewEmail({
      to: reservation.guestEmail,
      subject: subject,
      body: body,
      templateName: template.name
    });
    setShowSendModal(true);
  };

  const confirmSendEmail = () => {
    if (!previewEmail || !selectedReservation) return;

    const newEmail = {
      id: Date.now(),
      reservationId: selectedReservation.id,
      guestName: selectedReservation.guestName,
      guestEmail: selectedReservation.guestEmail,
      subject: previewEmail.subject,
      template: previewEmail.templateName,
      sentDate: new Date().toISOString(),
      status: 'sent'
    };

    setEmailHistory([newEmail, ...emailHistory]);
    setShowSendModal(false);
    setPreviewEmail(null);
    setSelectedReservation(null);
    alert('Email envoyé avec succès !');
  };

  const getUpcomingEmails = () => {
    const upcoming = [];
    const now = new Date();

    emailTemplates.filter(t => t.active).forEach(template => {
      reservations.forEach(res => {
        const checkIn = new Date(res.checkIn);
        const checkOut = new Date(res.checkOut);
        const bookingDate = new Date(res.checkIn);
        bookingDate.setDate(bookingDate.getDate() - 30); // Simulation date de réservation

        let sendDate = null;

        if (template.trigger === 'after_booking') {
          sendDate = new Date(bookingDate);
        } else if (template.trigger === 'days_after_booking') {
          sendDate = new Date(bookingDate);
          sendDate.setDate(sendDate.getDate() + template.delay);
        } else if (template.trigger === 'days_before_checkin') {
          sendDate = new Date(checkIn);
          sendDate.setDate(sendDate.getDate() - template.delay);
        } else if (template.trigger === 'on_checkin') {
          sendDate = new Date(checkIn);
        } else if (template.trigger === 'after_checkout') {
          sendDate = new Date(checkOut);
          sendDate.setDate(sendDate.getDate() + template.delay);
        }

        if (sendDate && sendDate > now) {
          upcoming.push({
            reservation: res,
            template: template,
            sendDate: sendDate
          });
        }
      });
    });

    return upcoming.sort((a, b) => a.sendDate - b.sendDate).slice(0, 10);
  };

  const upcomingEmails = getUpcomingEmails();

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Mail className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Emails Automatisés</h1>
          </div>
          {activeTab === 'templates' && (
            <button
              onClick={() => setShowTemplateModal(true)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <Plus className="w-5 h-5" />
              Nouveau template
            </button>
          )}
        </div>

        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'templates'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Templates ({emailTemplates.length})
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'upcoming'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            À venir ({upcomingEmails.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'history'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Historique ({emailHistory.length})
          </button>
          <button
            onClick={() => setActiveTab('send')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'send'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Envoyer manuel
          </button>
        </div>
      </div>

      {/* TAB: Templates */}
      {activeTab === 'templates' && (
        <div className="space-y-4">
          {emailTemplates.map(template => (
            <div key={template.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{template.name}</h3>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      template.active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {template.active ? 'Actif' : 'Inactif'}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Déclencheur:</span> {triggerLabels[template.trigger]}
                    {(template.trigger === 'days_after_booking' || template.trigger === 'days_before_checkin') && 
                      ` (${template.delay} jour${template.delay > 1 ? 's' : ''})`
                    }
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold">Sujet:</span> {template.subject}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleTemplate(template.id)}
                    className={`p-2 rounded-lg transition ${
                      template.active
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    title={template.active ? 'Désactiver' : 'Activer'}
                  >
                    {template.active ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => handleEditTemplate(template)}
                    className="p-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition"
                    title="Modifier"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteTemplate(template.id)}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    title="Supprimer"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-700 whitespace-pre-wrap">{template.body}</div>
              </div>
              <div className="mt-3 text-xs text-gray-500">
                <strong>Variables disponibles:</strong> {'{'}{'{'} guestName {'}'}{'}'},  {'{'}{'{'} propertyName {'}'}{'}'},  {'{'}{'{'} propertyAddress {'}'}{'}'},  {'{'}{'{'} checkIn {'}'}{'}'},  {'{'}{'{'} checkOut {'}'}{'}'},  {'{'}{'{'} numberOfGuests {'}'}{'}'} 
              </div>
            </div>
          ))}
          {emailTemplates.length === 0 && (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Aucun template d'email</p>
            </div>
          )}
        </div>
      )}

      {/* TAB: Upcoming */}
      {activeTab === 'upcoming' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Emails programmés</h2>
          <div className="space-y-3">
            {upcomingEmails.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-indigo-600" />
                    <div>
                      <div className="font-semibold text-gray-800">{item.template.name}</div>
                      <div className="text-sm text-gray-600">{item.reservation.guestName} - {item.reservation.propertyName}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-indigo-600">
                      {item.sendDate.toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {item.sendDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {upcomingEmails.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Aucun email programmé</p>
            </div>
          )}
        </div>
      )}

      {/* TAB: History */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Historique des emails</h2>
          <div className="space-y-3">
            {emailHistory.map(email => (
              <div key={email.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{email.subject}</div>
                      <div className="text-sm text-gray-600">
                        À: {email.guestName} ({email.guestEmail})
                      </div>
                      <div className="text-xs text-gray-500">Template: {email.template}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">
                      {new Date(email.sentDate).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(email.sentDate).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {emailHistory.length === 0 && (
            <div className="text-center py-12">
              <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Aucun email envoyé</p>
            </div>
          )}
        </div>
      )}

      {/* TAB: Send Manual */}
      {activeTab === 'send' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Envoyer un email manuel</h2>
          <div className="space-y-4">
            {reservations.map(res => (
              <div key={res.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-semibold text-gray-800">{res.guestName}</div>
                    <div className="text-sm text-gray-600">{res.propertyName}</div>
                    <div className="text-sm text-gray-500">
                      {new Date(res.checkIn).toLocaleDateString('fr-FR')} - {new Date(res.checkOut).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {emailTemplates.filter(t => t.active).map(template => (
                    <button
                      key={template.id}
                      onClick={() => handleSendEmail(res, template)}
                      className="px-3 py-1 text-sm bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition"
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Add/Edit Template */}
      {(showTemplateModal || editingTemplate) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 my-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editingTemplate ? 'Modifier le template' : 'Nouveau template'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom du template *</label>
                <input
                  type="text"
                  value={editingTemplate ? editingTemplate.name : newTemplate.name}
                  onChange={(e) => editingTemplate 
                    ? setEditingTemplate({...editingTemplate, name: e.target.value})
                    : setNewTemplate({...newTemplate, name: e.target.value})
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Ex: Confirmation de réservation"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sujet *</label>
                <input
                  type="text"
                  value={editingTemplate ? editingTemplate.subject : newTemplate.subject}
                  onChange={(e) => editingTemplate 
                    ? setEditingTemplate({...editingTemplate, subject: e.target.value})
                    : setNewTemplate({...newTemplate, subject: e.target.value})
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Ex: Merci pour votre réservation"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Corps du message *</label>
                <textarea
                  value={editingTemplate ? editingTemplate.body : newTemplate.body}
                  onChange={(e) => editingTemplate 
                    ? setEditingTemplate({...editingTemplate, body: e.target.value})
                    : setNewTemplate({...newTemplate, body: e.target.value})
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-48"
                  placeholder="Utilisez {{guestName}}, {{propertyName}}, etc."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Déclencheur</label>
                  <select
                    value={editingTemplate ? editingTemplate.trigger : newTemplate.trigger}
                    onChange={(e) => editingTemplate 
                      ? setEditingTemplate({...editingTemplate, trigger: e.target.value})
                      : setNewTemplate({...newTemplate, trigger: e.target.value})
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="after_booking">Après la réservation</option>
                    <option value="days_after_booking">X jours après la réservation</option>
                    <option value="days_before_checkin">X jours avant l'arrivée</option>
                    <option value="on_checkin">Le jour de l'arrivée</option>
                    <option value="after_checkout">Après le départ</option>
                  </select>
                </div>
                {(editingTemplate ? editingTemplate.trigger : newTemplate.trigger) !== 'after_booking' && 
                 (editingTemplate ? editingTemplate.trigger : newTemplate.trigger) !== 'on_checkin' && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Délai (jours)</label>
                    <input
                      type="number"
                      min="0"
                      value={editingTemplate ? editingTemplate.delay : newTemplate.delay}
                      onChange={(e) => editingTemplate 
                        ? setEditingTemplate({...editingTemplate, delay: parseInt(e.target.value) || 0})
                        : setNewTemplate({...newTemplate, delay: parseInt(e.target.value) || 0})
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm font-semibold text-gray-700 mb-2">Variables disponibles:</div>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>• <code>{'{'}{'{'} guestName {'}'}{'}'}</code> - Nom du client</div>
                  <div>• <code>{'{'}{'{'} propertyName {'}'}{'}'}</code> - Nom du logement</div>
                  <div>• <code>{'{'}{'{'} propertyAddress {'}'}{'}'}</code> - Adresse du logement</div>
                  <div>• <code>{'{'}{'{'} checkIn {'}'}{'}'}</code> - Date d'arrivée</div>
                  <div>• <code>{'{'}{'{'} checkOut {'}'}{'}'}</code> - Date de départ</div>
                  <div>• <code>{'{'}{'{'} numberOfGuests {'}'}{'}'}</code> - Nombre de personnes</div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {editingTemplate && (
                <button
                  onClick={() => handleDeleteTemplate(editingTemplate.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Supprimer
                </button>
              )}
              <div className="flex-1"></div>
              <button
                onClick={() => {
                  setShowTemplateModal(false);
                  setEditingTemplate(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={editingTemplate ? handleUpdateTemplate : handleAddTemplate}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                {editingTemplate ? 'Enregistrer' : 'Créer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Send Email Preview */}
      {showSendModal && previewEmail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Prévisualiser l'email</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">À:</label>
                <div className="text-gray-800">{previewEmail.to}</div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sujet:</label>
                <div className="text-gray-800">{previewEmail.subject}</div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message:</label>
                <div className="bg-gray-50 p-4 rounded-lg text-gray-800 whitespace-pre-wrap">
                  {previewEmail.body}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSendModal(false);
                  setPreviewEmail(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={confirmSendEmail}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanningModule;
