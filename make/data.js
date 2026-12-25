// Shared by the flight log maker (index.html) and the page it previews (view.html).
//  AIRPORTS: IATA code -> [city, lat, lon, tz] (tz = standard-time hours behind UTC; east of UTC is negative)
//            a 5th value of 0 means the airport doesn't follow US daylight saving time
//  AIRLINES: name -> [IATA code, line color]
//  The maker keeps answers as { year, name, flights: [{ d, from, to, air, no, dep, arr }] } with times as "HH:MM".
(function () {
  const A = {
    // United States
    ATL: ["Atlanta", 33.64, -84.43, 5], BOS: ["Boston", 42.36, -71.01, 5], BWI: ["Baltimore", 39.18, -76.67, 5],
    CLT: ["Charlotte", 35.21, -80.94, 5], DCA: ["Washington DC (Reagan)", 38.85, -77.04, 5], IAD: ["Washington DC (Dulles)", 38.95, -77.46, 5],
    DTW: ["Detroit", 42.21, -83.35, 5], EWR: ["Newark", 40.69, -74.17, 5], FLL: ["Fort Lauderdale", 26.07, -80.15, 5],
    JFK: ["New York (JFK)", 40.64, -73.78, 5], LGA: ["New York (LaGuardia)", 40.78, -73.87, 5], MCO: ["Orlando", 28.43, -81.31, 5],
    MIA: ["Miami", 25.79, -80.29, 5], PHL: ["Philadelphia", 39.87, -75.24, 5], TPA: ["Tampa", 27.98, -82.53, 5],
    RDU: ["Raleigh–Durham", 35.88, -78.79, 5], CLE: ["Cleveland", 41.41, -81.85, 5], IND: ["Indianapolis", 39.72, -86.29, 5],
    PIT: ["Pittsburgh", 40.49, -80.23, 5], CMH: ["Columbus", 40.0, -82.89, 5], CVG: ["Cincinnati", 39.05, -84.66, 5],
    JAX: ["Jacksonville", 30.49, -81.69, 5], RSW: ["Fort Myers", 26.54, -81.76, 5], PBI: ["West Palm Beach", 26.68, -80.1, 5],
    SDF: ["Louisville", 38.17, -85.74, 5], BDL: ["Hartford", 41.94, -72.68, 5], PVD: ["Providence", 41.73, -71.43, 5],
    ORF: ["Norfolk", 36.89, -76.2, 5], RIC: ["Richmond", 37.51, -77.32, 5], CHS: ["Charleston", 32.9, -80.04, 5],
    SAV: ["Savannah", 32.13, -81.2, 5], BUF: ["Buffalo", 42.94, -78.73, 5], ALB: ["Albany", 42.75, -73.8, 5],
    SYR: ["Syracuse", 43.11, -76.11, 5],
    ORD: ["Chicago (O'Hare)", 41.98, -87.9, 6], MDW: ["Chicago (Midway)", 41.79, -87.75, 6], DFW: ["Dallas–Fort Worth", 32.899, -97.040, 6],
    DAL: ["Dallas (Love Field)", 32.85, -96.85, 6], IAH: ["Houston (Bush)", 29.98, -95.34, 6], HOU: ["Houston (Hobby)", 29.65, -95.28, 6],
    AUS: ["Austin", 30.19, -97.67, 6], SAT: ["San Antonio", 29.53, -98.47, 6], MSP: ["Minneapolis", 44.88, -93.22, 6],
    BNA: ["Nashville", 36.12, -86.68, 6], STL: ["St. Louis", 38.75, -90.37, 6], MSY: ["New Orleans", 29.99, -90.26, 6],
    MCI: ["Kansas City", 39.3, -94.71, 6], OKC: ["Oklahoma City", 35.39, -97.6, 6], OMA: ["Omaha", 41.3, -95.89, 6],
    MKE: ["Milwaukee", 42.95, -87.9, 6], MEM: ["Memphis", 35.04, -89.98, 6], BHM: ["Birmingham", 33.56, -86.75, 6],
    MSN: ["Madison", 43.14, -89.34, 6], DSM: ["Des Moines", 41.53, -93.66, 6], LIT: ["Little Rock", 34.73, -92.22, 6],
    TUL: ["Tulsa", 36.2, -95.89, 6],
    DEN: ["Denver", 39.86, -104.67, 7], SLC: ["Salt Lake City", 40.79, -111.98, 7], ABQ: ["Albuquerque", 35.04, -106.61, 7],
    BOI: ["Boise", 43.56, -116.22, 7], ELP: ["El Paso", 31.81, -106.38, 7],
    PHX: ["Phoenix", 33.43, -112.01, 7, 0], TUS: ["Tucson", 32.12, -110.94, 7, 0],
    LAX: ["Los Angeles", 33.94, -118.41, 8], SFO: ["San Francisco", 37.619, -122.375, 8], SJC: ["San José", 37.363, -121.929, 8],
    OAK: ["Oakland", 37.72, -122.22, 8], SEA: ["Seattle", 47.449, -122.309, 8], PDX: ["Portland", 45.59, -122.6, 8],
    LAS: ["Las Vegas", 36.08, -115.15, 8], SAN: ["San Diego", 32.73, -117.19, 8], SMF: ["Sacramento", 38.7, -121.59, 8],
    SNA: ["Orange County", 33.68, -117.87, 8], BUR: ["Burbank", 34.2, -118.36, 8], ONT: ["Ontario", 34.06, -117.6, 8],
    LGB: ["Long Beach", 33.82, -118.15, 8], RNO: ["Reno", 39.5, -119.77, 8], GEG: ["Spokane", 47.62, -117.53, 8],
    PSP: ["Palm Springs", 33.83, -116.51, 8], SBA: ["Santa Barbara", 34.43, -119.84, 8], FAT: ["Fresno", 36.78, -119.72, 8],
    ANC: ["Anchorage", 61.17, -149.99, 9],
    HNL: ["Honolulu", 21.32, -157.92, 10, 0], OGG: ["Maui", 20.9, -156.43, 10, 0], KOA: ["Kona", 19.74, -156.05, 10, 0],
    LIH: ["Kauai", 21.98, -159.34, 10, 0], SJU: ["San Juan", 18.44, -66.0, 4, 0],
    // Canada and Mexico
    YVR: ["Vancouver", 49.19, -123.18, 8], YYC: ["Calgary", 51.13, -114.01, 7], YYZ: ["Toronto", 43.68, -79.63, 5],
    YUL: ["Montréal", 45.47, -73.74, 5], MEX: ["Mexico City", 19.44, -99.07, 6, 0], CUN: ["Cancún", 21.04, -86.87, 5, 0],
    SJD: ["Los Cabos", 23.15, -109.72, 7, 0], PVR: ["Puerto Vallarta", 20.68, -105.25, 6, 0], GDL: ["Guadalajara", 20.52, -103.31, 6, 0],
    // Europe and the Middle East
    LHR: ["London (Heathrow)", 51.47, -0.45, 0, 0], DUB: ["Dublin", 53.43, -6.25, 0, 0], CDG: ["Paris (Charles de Gaulle)", 49.01, 2.55, -1, 0],
    AMS: ["Amsterdam", 52.31, 4.76, -1, 0], FRA: ["Frankfurt", 50.03, 8.56, -1, 0], MUC: ["Munich", 48.35, 11.79, -1, 0],
    MAD: ["Madrid", 40.47, -3.56, -1, 0], BCN: ["Barcelona", 41.3, 2.08, -1, 0], FCO: ["Rome", 41.8, 12.25, -1, 0],
    ZRH: ["Zurich", 47.46, 8.55, -1, 0], IST: ["Istanbul", 41.26, 28.74, -3, 0], DXB: ["Dubai", 25.25, 55.36, -4, 0],
    DOH: ["Doha", 25.27, 51.61, -3, 0],
    // Asia and Oceania
    TPE: ["Taipei (Taoyuan)", 25.08, 121.23, -8, 0], TSA: ["Taipei (Songshan)", 25.07, 121.55, -8, 0], KHH: ["Kaohsiung", 22.58, 120.35, -8, 0],
    HND: ["Tokyo (Haneda)", 35.55, 139.78, -9, 0], NRT: ["Tokyo (Narita)", 35.77, 140.39, -9, 0], KIX: ["Osaka (Kansai)", 34.43, 135.24, -9, 0],
    ICN: ["Seoul (Incheon)", 37.46, 126.44, -9, 0], HKG: ["Hong Kong", 22.31, 113.92, -8, 0], PVG: ["Shanghai (Pudong)", 31.14, 121.81, -8, 0],
    PEK: ["Beijing (Capital)", 40.08, 116.58, -8, 0], SIN: ["Singapore", 1.36, 103.99, -8, 0], BKK: ["Bangkok (Suvarnabhumi)", 13.69, 100.75, -7, 0],
    MNL: ["Manila", 14.51, 121.02, -8, 0], SYD: ["Sydney", -33.94, 151.18, -10, 0], MEL: ["Melbourne", -37.67, 144.84, -10, 0],
    AKL: ["Auckland", -37.01, 174.79, -12, 0],
    // South America
    GRU: ["São Paulo (Guarulhos)", -23.43, -46.47, 3, 0], LIM: ["Lima", -12.02, -77.11, 5, 0], BOG: ["Bogotá", 4.7, -74.15, 5, 0],
    // more of the world: Americas, Europe, Middle East, Africa, Asia, Oceania
    YEG: ["Edmonton", 53.31, -113.58, 7], YOW: ["Ottawa", 45.32, -75.67, 5], YHZ: ["Halifax", 44.88, -63.51, 4],
    YWG: ["Winnipeg", 49.91, -97.24, 6], YYJ: ["Victoria", 48.65, -123.43, 8], YQB: ["Québec City", 46.79, -71.39, 5],
    MTY: ["Monterrey", 25.78, -100.11, 6, 0], TIJ: ["Tijuana", 32.54, -116.97, 8], MID: ["Mérida", 20.94, -89.66, 6, 0],
    OAX: ["Oaxaca", 17.0, -96.73, 6, 0], TQO: ["Tulum", 20.17, -87.66, 5, 0], NAS: ["Nassau", 25.04, -77.47, 5],
    HAV: ["Havana", 22.99, -82.41, 5], MBJ: ["Montego Bay", 18.5, -77.91, 5, 0], KIN: ["Kingston", 17.94, -76.79, 5, 0],
    PUJ: ["Punta Cana", 18.57, -68.36, 4, 0], SDQ: ["Santo Domingo", 18.43, -69.67, 4, 0], AUA: ["Aruba", 12.5, -70.02, 4, 0],
    CUR: ["Curaçao", 12.19, -68.96, 4, 0], SXM: ["St. Maarten", 18.04, -63.11, 4, 0], BGI: ["Barbados", 13.07, -59.49, 4, 0],
    GCM: ["Grand Cayman", 19.29, -81.36, 5, 0], POS: ["Port of Spain", 10.6, -61.34, 4, 0], STT: ["St. Thomas", 18.34, -64.97, 4, 0],
    BDA: ["Bermuda", 32.36, -64.68, 4], GUA: ["Guatemala City", 14.58, -90.53, 6, 0], SAL: ["San Salvador", 13.44, -89.06, 6, 0],
    BZE: ["Belize City", 17.54, -88.31, 6, 0], LIR: ["Liberia (Costa Rica)", 10.59, -85.54, 6, 0], SJO: ["San José (Costa Rica)", 9.99, -84.21, 6, 0],
    PTY: ["Panama City", 9.07, -79.38, 5, 0], MDE: ["Medellín", 6.16, -75.42, 5, 0], CTG: ["Cartagena", 10.44, -75.51, 5, 0],
    UIO: ["Quito", -0.13, -78.36, 5, 0], GYE: ["Guayaquil", -2.16, -79.88, 5, 0], CUZ: ["Cusco", -13.54, -71.94, 5, 0],
    LPB: ["La Paz", -16.51, -68.19, 4, 0], SCL: ["Santiago", -33.39, -70.79, 4, 0], EZE: ["Buenos Aires (Ezeiza)", -34.82, -58.54, 3, 0],
    AEP: ["Buenos Aires (Aeroparque)", -34.56, -58.42, 3, 0], MVD: ["Montevideo", -34.84, -56.03, 3, 0], ASU: ["Asunción", -25.24, -57.52, 3, 0],
    GIG: ["Rio de Janeiro (Galeão)", -22.81, -43.25, 3, 0], SDU: ["Rio de Janeiro (Santos Dumont)", -22.91, -43.16, 3, 0], CGH: ["São Paulo (Congonhas)", -23.63, -46.66, 3, 0],
    BSB: ["Brasília", -15.87, -47.92, 3, 0], SSA: ["Salvador", -12.91, -38.32, 3, 0], CCS: ["Caracas", 10.6, -67.01, 4, 0],
    LGW: ["London (Gatwick)", 51.15, -0.19, 0, 0], STN: ["London (Stansted)", 51.89, 0.24, 0, 0], LTN: ["London (Luton)", 51.87, -0.37, 0, 0],
    LCY: ["London (City)", 51.51, 0.05, 0, 0], MAN: ["Manchester", 53.35, -2.27, 0, 0], EDI: ["Edinburgh", 55.95, -3.37, 0, 0],
    GLA: ["Glasgow", 55.87, -4.43, 0, 0], BHX: ["Birmingham (UK)", 52.45, -1.75, 0, 0], BRS: ["Bristol", 51.38, -2.72, 0, 0],
    BFS: ["Belfast", 54.66, -6.22, 0, 0], SNN: ["Shannon", 52.7, -8.92, 0, 0], KEF: ["Reykjavík", 63.99, -22.61, 0, 0],
    ORY: ["Paris (Orly)", 48.73, 2.36, -1, 0], NCE: ["Nice", 43.66, 7.22, -1, 0], LYS: ["Lyon", 45.73, 5.08, -1, 0],
    MRS: ["Marseille", 43.44, 5.21, -1, 0], TLS: ["Toulouse", 43.63, 1.37, -1, 0], BRU: ["Brussels", 50.9, 4.48, -1, 0],
    LUX: ["Luxembourg", 49.63, 6.21, -1, 0], EIN: ["Eindhoven", 51.45, 5.37, -1, 0], BER: ["Berlin", 52.36, 13.5, -1, 0],
    HAM: ["Hamburg", 53.63, 9.99, -1, 0], DUS: ["Düsseldorf", 51.29, 6.77, -1, 0], CGN: ["Cologne", 50.87, 7.14, -1, 0],
    STR: ["Stuttgart", 48.69, 9.22, -1, 0], VIE: ["Vienna", 48.11, 16.57, -1, 0], SZG: ["Salzburg", 47.79, 13.0, -1, 0],
    GVA: ["Geneva", 46.24, 6.11, -1, 0], BSL: ["Basel", 47.59, 7.53, -1, 0], MXP: ["Milan (Malpensa)", 45.63, 8.72, -1, 0],
    LIN: ["Milan (Linate)", 45.45, 9.28, -1, 0], VCE: ["Venice", 45.51, 12.35, -1, 0], FLR: ["Florence", 43.81, 11.2, -1, 0],
    PSA: ["Pisa", 43.68, 10.39, -1, 0], BLQ: ["Bologna", 44.53, 11.29, -1, 0], NAP: ["Naples", 40.89, 14.29, -1, 0],
    CTA: ["Catania", 37.47, 15.07, -1, 0], PMO: ["Palermo", 38.18, 13.09, -1, 0], LIS: ["Lisbon", 38.77, -9.13, 0, 0],
    OPO: ["Porto", 41.24, -8.68, 0, 0], FAO: ["Faro", 37.01, -7.97, 0, 0], PDL: ["Ponta Delgada", 37.74, -25.7, 1, 0],
    AGP: ["Málaga", 36.67, -4.5, -1, 0], SVQ: ["Seville", 37.42, -5.89, -1, 0], VLC: ["Valencia", 39.49, -0.48, -1, 0],
    BIO: ["Bilbao", 43.3, -2.91, -1, 0], PMI: ["Palma de Mallorca", 39.55, 2.74, -1, 0], IBZ: ["Ibiza", 38.87, 1.37, -1, 0],
    TFS: ["Tenerife", 28.04, -16.57, 0, 0], CPH: ["Copenhagen", 55.62, 12.65, -1, 0], ARN: ["Stockholm", 59.65, 17.93, -1, 0],
    GOT: ["Gothenburg", 57.66, 12.29, -1, 0], OSL: ["Oslo", 60.19, 11.1, -1, 0], BGO: ["Bergen", 60.29, 5.22, -1, 0],
    TOS: ["Tromsø", 69.68, 18.92, -1, 0], HEL: ["Helsinki", 60.32, 24.96, -2, 0], RVN: ["Rovaniemi", 66.56, 25.83, -2, 0],
    TLL: ["Tallinn", 59.41, 24.83, -2, 0], RIX: ["Riga", 56.92, 23.97, -2, 0], VNO: ["Vilnius", 54.63, 25.29, -2, 0],
    WAW: ["Warsaw", 52.17, 20.97, -1, 0], KRK: ["Kraków", 50.08, 19.78, -1, 0], PRG: ["Prague", 50.1, 14.26, -1, 0],
    BUD: ["Budapest", 47.44, 19.26, -1, 0], OTP: ["Bucharest", 44.57, 26.08, -2, 0], SOF: ["Sofia", 42.7, 23.41, -2, 0],
    BEG: ["Belgrade", 44.82, 20.31, -1, 0], ZAG: ["Zagreb", 45.74, 16.07, -1, 0], SPU: ["Split", 43.54, 16.3, -1, 0],
    DBV: ["Dubrovnik", 42.56, 18.27, -1, 0], LJU: ["Ljubljana", 46.22, 14.46, -1, 0], TIA: ["Tirana", 41.41, 19.72, -1, 0],
    ATH: ["Athens", 37.94, 23.95, -2, 0], SKG: ["Thessaloniki", 40.52, 22.97, -2, 0], JTR: ["Santorini", 36.4, 25.48, -2, 0],
    JMK: ["Mykonos", 37.44, 25.35, -2, 0], HER: ["Heraklion", 35.34, 25.18, -2, 0], MLA: ["Malta", 35.86, 14.48, -1, 0],
    LCA: ["Larnaca", 34.88, 33.63, -2, 0], SAW: ["Istanbul (Sabiha Gökçen)", 40.9, 29.31, -3, 0], AYT: ["Antalya", 36.9, 30.8, -3, 0],
    ESB: ["Ankara", 40.13, 33.0, -3, 0], ASR: ["Kayseri (Cappadocia)", 38.77, 35.5, -3, 0], TBS: ["Tbilisi", 41.67, 44.95, -4, 0],
    EVN: ["Yerevan", 40.15, 44.4, -4, 0], GYD: ["Baku", 40.47, 50.05, -4, 0], AUH: ["Abu Dhabi", 24.43, 54.65, -4, 0],
    BAH: ["Bahrain", 26.27, 50.63, -3, 0], KWI: ["Kuwait City", 29.23, 47.97, -3, 0], MCT: ["Muscat", 23.59, 58.28, -4, 0],
    RUH: ["Riyadh", 24.96, 46.7, -3, 0], JED: ["Jeddah", 21.68, 39.16, -3, 0], AMM: ["Amman", 31.72, 35.99, -2, 0],
    BEY: ["Beirut", 33.82, 35.49, -2, 0], TLV: ["Tel Aviv", 32.01, 34.89, -2, 0], CAI: ["Cairo", 30.12, 31.41, -2, 0],
    HRG: ["Hurghada", 27.18, 33.8, -2, 0], LXR: ["Luxor", 25.67, 32.71, -2, 0], CMN: ["Casablanca", 33.37, -7.59, 0, 0],
    RAK: ["Marrakesh", 31.61, -8.04, 0, 0], TUN: ["Tunis", 36.85, 10.23, -1, 0], ALG: ["Algiers", 36.69, 3.22, -1, 0],
    LOS: ["Lagos", 6.58, 3.32, -1, 0], ABV: ["Abuja", 9.01, 7.26, -1, 0], ACC: ["Accra", 5.61, -0.17, 0, 0],
    DSS: ["Dakar", 14.67, -17.07, 0, 0], ABJ: ["Abidjan", 5.26, -3.93, 0, 0], ADD: ["Addis Ababa", 8.98, 38.8, -3, 0],
    NBO: ["Nairobi", -1.32, 36.93, -3, 0], EBB: ["Entebbe", 0.04, 32.44, -3, 0], KGL: ["Kigali", -1.97, 30.14, -2, 0],
    JRO: ["Kilimanjaro", -3.43, 37.07, -3, 0], DAR: ["Dar es Salaam", -6.88, 39.2, -3, 0], ZNZ: ["Zanzibar", -6.22, 39.22, -3, 0],
    JNB: ["Johannesburg", -26.14, 28.25, -2, 0], CPT: ["Cape Town", -33.97, 18.6, -2, 0], DUR: ["Durban", -29.61, 31.12, -2, 0],
    VFA: ["Victoria Falls", -18.1, 25.84, -2, 0], WDH: ["Windhoek", -22.48, 17.47, -2, 0], MRU: ["Mauritius", -20.43, 57.68, -4, 0],
    SEZ: ["Seychelles", -4.67, 55.52, -4, 0], TNR: ["Antananarivo", -18.8, 47.48, -3, 0], DEL: ["Delhi", 28.57, 77.1, -5.5, 0],
    BOM: ["Mumbai", 19.09, 72.87, -5.5, 0], BLR: ["Bengaluru", 13.2, 77.71, -5.5, 0], MAA: ["Chennai", 12.99, 80.17, -5.5, 0],
    HYD: ["Hyderabad", 17.24, 78.43, -5.5, 0], CCU: ["Kolkata", 22.65, 88.45, -5.5, 0], AMD: ["Ahmedabad", 23.07, 72.63, -5.5, 0],
    COK: ["Kochi", 10.15, 76.4, -5.5, 0], GOI: ["Goa", 15.38, 73.83, -5.5, 0], JAI: ["Jaipur", 26.82, 75.81, -5.5, 0],
    CMB: ["Colombo", 7.18, 79.88, -5.5, 0], MLE: ["Malé", 4.19, 73.53, -5, 0], KTM: ["Kathmandu", 27.7, 85.36, -5.75, 0],
    DAC: ["Dhaka", 23.84, 90.4, -6, 0], KHI: ["Karachi", 24.91, 67.16, -5, 0], LHE: ["Lahore", 31.52, 74.4, -5, 0],
    ISB: ["Islamabad", 33.55, 72.83, -5, 0], TAS: ["Tashkent", 41.26, 69.28, -5, 0], ALA: ["Almaty", 43.35, 77.04, -5, 0],
    ULN: ["Ulaanbaatar", 47.65, 106.82, -8, 0], DMK: ["Bangkok (Don Mueang)", 13.91, 100.61, -7, 0], HKT: ["Phuket", 8.11, 98.31, -7, 0],
    CNX: ["Chiang Mai", 18.77, 98.96, -7, 0], USM: ["Koh Samui", 9.55, 100.06, -7, 0], KBV: ["Krabi", 8.1, 98.99, -7, 0],
    SGN: ["Ho Chi Minh City", 10.82, 106.65, -7, 0], HAN: ["Hanoi", 21.22, 105.81, -7, 0], DAD: ["Da Nang", 16.04, 108.2, -7, 0],
    CXR: ["Nha Trang", 12.0, 109.22, -7, 0], PQC: ["Phú Quốc", 10.17, 103.99, -7, 0], KTI: ["Phnom Penh", 11.36, 104.92, -7, 0],
    SAI: ["Siem Reap", 13.37, 104.22, -7, 0], LPQ: ["Luang Prabang", 19.9, 102.16, -7, 0], VTE: ["Vientiane", 17.99, 102.56, -7, 0],
    RGN: ["Yangon", 16.91, 96.13, -6.5, 0], KUL: ["Kuala Lumpur", 2.75, 101.71, -8, 0], PEN: ["Penang", 5.3, 100.28, -8, 0],
    LGK: ["Langkawi", 6.33, 99.73, -8, 0], BKI: ["Kota Kinabalu", 5.94, 116.05, -8, 0], CGK: ["Jakarta", -6.13, 106.66, -7, 0],
    DPS: ["Bali (Denpasar)", -8.75, 115.17, -8, 0], YIA: ["Yogyakarta", -7.91, 110.06, -7, 0], SUB: ["Surabaya", -7.38, 112.79, -7, 0],
    CEB: ["Cebu", 10.31, 123.98, -8, 0], CRK: ["Clark", 15.19, 120.56, -8, 0], MPH: ["Boracay (Caticlan)", 11.92, 121.95, -8, 0],
    RMQ: ["Taichung", 24.26, 120.62, -8, 0], TNN: ["Tainan", 22.95, 120.21, -8, 0], HUN: ["Hualien", 24.02, 121.62, -8, 0],
    MFM: ["Macau", 22.15, 113.59, -8, 0], CAN: ["Guangzhou", 23.39, 113.3, -8, 0], SZX: ["Shenzhen", 22.64, 113.81, -8, 0],
    SHA: ["Shanghai (Hongqiao)", 31.2, 121.34, -8, 0], PKX: ["Beijing (Daxing)", 39.51, 116.41, -8, 0], CTU: ["Chengdu (Shuangliu)", 30.58, 103.95, -8, 0],
    TFU: ["Chengdu (Tianfu)", 30.32, 104.44, -8, 0], CKG: ["Chongqing", 29.72, 106.64, -8, 0], XIY: ["Xi'an", 34.45, 108.75, -8, 0],
    HGH: ["Hangzhou", 30.23, 120.43, -8, 0], NKG: ["Nanjing", 31.74, 118.86, -8, 0], XMN: ["Xiamen", 24.54, 118.13, -8, 0],
    TAO: ["Qingdao", 36.36, 120.09, -8, 0], WUH: ["Wuhan", 30.78, 114.21, -8, 0], KMG: ["Kunming", 25.1, 102.93, -8, 0],
    SYX: ["Sanya", 18.3, 109.41, -8, 0], GMP: ["Seoul (Gimpo)", 37.56, 126.79, -9, 0], PUS: ["Busan", 35.18, 128.94, -9, 0],
    CJU: ["Jeju", 33.51, 126.49, -9, 0], ITM: ["Osaka (Itami)", 34.79, 135.44, -9, 0], UKB: ["Kobe", 34.63, 135.22, -9, 0],
    NGO: ["Nagoya", 34.86, 136.81, -9, 0], FUK: ["Fukuoka", 33.59, 130.45, -9, 0], CTS: ["Sapporo", 42.78, 141.69, -9, 0],
    OKA: ["Okinawa", 26.2, 127.65, -9, 0], SDJ: ["Sendai", 38.14, 140.92, -9, 0], HIJ: ["Hiroshima", 34.44, 132.92, -9, 0],
    KOJ: ["Kagoshima", 31.8, 130.72, -9, 0], KMQ: ["Kanazawa (Komatsu)", 36.39, 136.41, -9, 0], ISG: ["Ishigaki", 24.4, 124.25, -9, 0],
    BNE: ["Brisbane", -27.38, 153.12, -10, 0], OOL: ["Gold Coast", -28.16, 153.5, -10, 0], CNS: ["Cairns", -16.89, 145.75, -10, 0],
    PER: ["Perth", -31.94, 115.97, -8, 0], ADL: ["Adelaide", -34.95, 138.53, -9.5, 0], CBR: ["Canberra", -35.31, 149.19, -10, 0],
    HBA: ["Hobart", -42.84, 147.51, -10, 0], DRW: ["Darwin", -12.41, 130.88, -9.5, 0], CHC: ["Christchurch", -43.49, 172.53, -12, 0],
    WLG: ["Wellington", -41.33, 174.81, -12, 0], ZQN: ["Queenstown", -45.02, 168.74, -12, 0], NAN: ["Nadi", -17.76, 177.44, -12, 0],
    PPT: ["Tahiti (Papeete)", -17.55, -149.61, 10, 0], NOU: ["Nouméa", -22.01, 166.21, -11, 0], GUM: ["Guam", 13.48, 144.8, -10, 0],
    SPN: ["Saipan", 15.12, 145.73, -10, 0], PNH: ["Phnom Penh (old airport)", 11.55, 104.84, -7, 0],
  };
  const L = {
    Alaska: ["AS", "#1FA0C0"], American: ["AA", "#0078D2"], Delta: ["DL", "#E3132C"], Frontier: ["F9", "#2E8B57"],
    Southwest: ["WN", "#F5A800"], United: ["UA", "#0B2A7A"], JetBlue: ["B6", "#0033A0"], Spirit: ["NK", "#b39200"],
    Hawaiian: ["HA", "#6a2c91"], Allegiant: ["G4", "#f7941d"], "Sun Country": ["SY", "#e2581b"], Breeze: ["MX", "#1d9bd7"],
    "Air Canada": ["AC", "#d22630"], WestJet: ["WS", "#00a4a6"], Aeroméxico: ["AM", "#0b2343"], Volaris: ["Y4", "#a12a8b"],
    "EVA Air": ["BR", "#00854a"], "China Airlines": ["CI", "#b5121b"], STARLUX: ["JX", "#bd8450"], "Japan Airlines": ["JL", "#c8102e"],
    ANA: ["NH", "#13448f"], "Korean Air": ["KE", "#1e88c9"], "Cathay Pacific": ["CX", "#006564"], "Singapore Airlines": ["SQ", "#e0901a"],
    Emirates: ["EK", "#d71a21"], "Qatar Airways": ["QR", "#5c0632"], "British Airways": ["BA", "#2a5caa"], Lufthansa: ["LH", "#05164d"],
    "Air France": ["AF", "#d5202a"], KLM: ["KL", "#00a1de"], "Turkish Airlines": ["TK", "#c70a0c"], Qantas: ["QF", "#e40000"],
    "Virgin Atlantic": ["VS", "#c8102e"], "Iberia": ["IB", "#d7192d"], "SWISS": ["LX", "#d0021b"], "Austrian Airlines": ["OS", "#d81e05"],
    "ITA Airways": ["AZ", "#0a5fb4"], "TAP Air Portugal": ["TP", "#1f9d55"], "SAS": ["SK", "#2a3a8f"], "Finnair": ["AY", "#0b1560"],
    "Icelandair": ["FI", "#0d3a7d"], "Aer Lingus": ["EI", "#00857d"], "Ryanair": ["FR", "#0d3692"], "easyJet": ["U2", "#ff6600"],
    "Wizz Air": ["W6", "#c6007e"], "Vueling": ["VY", "#e0b400"], "Norwegian": ["DY", "#d81939"], "LOT Polish Airlines": ["LO", "#11397e"],
    "Brussels Airlines": ["SN", "#0b2a6b"], "Condor": ["DE", "#e8a200"], "Eurowings": ["EW", "#971b57"], "Aegean": ["A3", "#1b4f9c"],
    "Transavia": ["HV", "#00b140"], "French bee": ["BF", "#0093d0"], "Etihad": ["EY", "#a58a4a"], "Saudia": ["SV", "#046a38"],
    "El Al": ["LY", "#0f3aa0"], "Royal Jordanian": ["RJ", "#6b5b4b"], "EgyptAir": ["MS", "#00386b"], "Ethiopian Airlines": ["ET", "#2f8f3a"],
    "Kenya Airways": ["KQ", "#c8102e"], "South African Airways": ["SA", "#1c3f94"], "Royal Air Maroc": ["AT", "#b5122b"], "Air India": ["AI", "#c8102e"],
    "IndiGo": ["6E", "#1a2f8a"], "SriLankan Airlines": ["UL", "#0f5a9c"], "Thai Airways": ["TG", "#5a2d82"], "Vietnam Airlines": ["VN", "#0f5f78"],
    "VietJet Air": ["VJ", "#e21b22"], "Malaysia Airlines": ["MH", "#c8102e"], "AirAsia": ["AK", "#e2231a"], "Garuda Indonesia": ["GA", "#007c8a"],
    "Philippine Airlines": ["PR", "#1c3f94"], "Cebu Pacific": ["5J", "#e0a800"], "Asiana Airlines": ["OZ", "#c0392b"], "Jeju Air": ["7C", "#ff6a13"],
    "T'way Air": ["TW", "#d0021b"], "Jin Air": ["LJ", "#5b9a1f"], "Peach": ["MM", "#c2188b"], "ZIPAIR": ["ZG", "#4a8a6a"],
    "Scoot": ["TR", "#d9b800"], "Tigerair Taiwan": ["IT", "#f08a00"], "Air China": ["CA", "#c8102e"], "China Eastern": ["MU", "#1d2f7c"],
    "China Southern": ["CZ", "#0086c8"], "Hainan Airlines": ["HU", "#c8102e"], "HK Express": ["UO", "#6a2c91"], "Hong Kong Airlines": ["HX", "#c8102e"],
    "Jetstar": ["JQ", "#ff5115"], "Virgin Australia": ["VA", "#c8102e"], "Air New Zealand": ["NZ", "#1a1a1a"], "Fiji Airways": ["FJ", "#7a4a2b"],
    "Air Tahiti Nui": ["TN", "#0091b3"], "LATAM": ["LA", "#f0386b"], "Avianca": ["AV", "#d0021b"], "Copa Airlines": ["CM", "#005daa"],
    "Azul": ["AD", "#00539b"], "GOL": ["G3", "#ff7020"], "Aerolíneas Argentinas": ["AR", "#00a3e0"], "Viva": ["VB", "#00a54f"],
    "Porter": ["PD", "#1d3557"], "Air Transat": ["TS", "#0093d0"], "Flair": ["F8", "#6cb33f"], "Caribbean Airlines": ["BW", "#6a2c91"],
    "Avelo": ["XP", "#4b2a85"],
  };
  // which country each airport is in (everything not listed is in the United States)
  const BY_COUNTRY = {
    "Albania": "TIA", "Algeria": "ALG", "Argentina": "EZE AEP", "Armenia": "EVN",
    "Aruba": "AUA", "Australia": "SYD MEL BNE OOL CNS PER ADL CBR HBA DRW", "Austria": "VIE SZG", "Azerbaijan": "GYD",
    "Bahamas": "NAS", "Bahrain": "BAH", "Bangladesh": "DAC", "Barbados": "BGI",
    "Belgium": "BRU", "Belize": "BZE", "Bermuda": "BDA", "Bolivia": "LPB",
    "Brazil": "GRU GIG SDU CGH BSB SSA", "Bulgaria": "SOF", "Cambodia": "KTI SAI PNH", "Canada": "YVR YYC YYZ YUL YEG YOW YHZ YWG YYJ YQB",
    "Cayman Islands": "GCM", "Chile": "SCL", "China": "PVG PEK CAN SZX SHA PKX CTU TFU CKG XIY HGH NKG XMN TAO WUH KMG SYX", "Colombia": "BOG MDE CTG",
    "Costa Rica": "LIR SJO", "Croatia": "ZAG SPU DBV", "Cuba": "HAV", "Curaçao": "CUR",
    "Cyprus": "LCA", "Czechia": "PRG", "Denmark": "CPH", "Dominican Republic": "PUJ SDQ",
    "Ecuador": "UIO GYE", "Egypt": "CAI HRG LXR", "El Salvador": "SAL", "Estonia": "TLL",
    "Ethiopia": "ADD", "Fiji": "NAN", "Finland": "HEL RVN", "France": "CDG ORY NCE LYS MRS TLS",
    "French Polynesia": "PPT", "Georgia": "TBS", "Germany": "FRA MUC BER HAM DUS CGN STR", "Ghana": "ACC",
    "Greece": "ATH SKG JTR JMK HER", "Guam": "GUM", "Guatemala": "GUA", "Hong Kong": "HKG",
    "Hungary": "BUD", "Iceland": "KEF", "India": "DEL BOM BLR MAA HYD CCU AMD COK GOI JAI", "Indonesia": "CGK DPS YIA SUB",
    "Ireland": "DUB SNN", "Israel": "TLV", "Italy": "FCO MXP LIN VCE FLR PSA BLQ NAP CTA PMO", "Ivory Coast": "ABJ",
    "Jamaica": "MBJ KIN", "Japan": "HND NRT KIX ITM UKB NGO FUK CTS OKA SDJ HIJ KOJ KMQ ISG", "Jordan": "AMM", "Kazakhstan": "ALA",
    "Kenya": "NBO", "Kuwait": "KWI", "Laos": "LPQ VTE", "Latvia": "RIX",
    "Lebanon": "BEY", "Lithuania": "VNO", "Luxembourg": "LUX", "Macau": "MFM",
    "Madagascar": "TNR", "Malaysia": "KUL PEN LGK BKI", "Maldives": "MLE", "Malta": "MLA",
    "Mauritius": "MRU", "Mexico": "MEX CUN SJD PVR GDL MTY TIJ MID OAX TQO", "Mongolia": "ULN", "Morocco": "CMN RAK",
    "Myanmar": "RGN", "Namibia": "WDH", "Nepal": "KTM", "Netherlands": "AMS EIN",
    "New Caledonia": "NOU", "New Zealand": "AKL CHC WLG ZQN", "Nigeria": "LOS ABV", "Northern Mariana Islands": "SPN",
    "Norway": "OSL BGO TOS", "Oman": "MCT", "Pakistan": "KHI LHE ISB", "Panama": "PTY",
    "Paraguay": "ASU", "Peru": "LIM CUZ", "Philippines": "MNL CEB CRK MPH", "Poland": "WAW KRK",
    "Portugal": "LIS OPO FAO PDL", "Puerto Rico": "SJU", "Qatar": "DOH", "Romania": "OTP",
    "Rwanda": "KGL", "Saudi Arabia": "RUH JED", "Senegal": "DSS", "Serbia": "BEG",
    "Seychelles": "SEZ", "Singapore": "SIN", "Sint Maarten": "SXM", "Slovenia": "LJU",
    "South Africa": "JNB CPT DUR", "South Korea": "ICN GMP PUS CJU", "Spain": "MAD BCN AGP SVQ VLC BIO PMI IBZ TFS", "Sri Lanka": "CMB",
    "Sweden": "ARN GOT", "Switzerland": "ZRH GVA BSL", "Taiwan": "TPE TSA KHH RMQ TNN HUN", "Tanzania": "JRO DAR ZNZ",
    "Thailand": "BKK DMK HKT CNX USM KBV", "Trinidad and Tobago": "POS", "Tunisia": "TUN", "Turkey": "IST SAW AYT ESB ASR",
    "US Virgin Islands": "STT", "Uganda": "EBB", "United Arab Emirates": "DXB AUH", "United Kingdom": "LHR LGW STN LTN LCY MAN EDI GLA BHX BRS BFS",
    "Uruguay": "MVD", "Uzbekistan": "TAS", "Venezuela": "CCS", "Vietnam": "SGN HAN DAD CXR PQC",
    "Zimbabwe": "VFA",
  };
  const COUNTRY = {}; Object.keys(A).forEach(c => COUNTRY[c] = "United States"); Object.entries(BY_COUNTRY).forEach(([n, l]) => l.split(" ").forEach(c => COUNTRY[c] = n));
  window.FL_COUNTRY = COUNTRY;
  window.FL_AIRPORTS = A;
  window.FL_AIRLINES = L;

  const t12 = s => { const [h, m] = s.split(":").map(Number); return `${(h % 12) || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  // Which day does a flight land, compared with the day it left? Uses the distance and both time zones, so a 3 PM landing in Tokyo
  // after an 11 AM departure from San Francisco is the next day, and a flight back over the Pacific can land "earlier" the same day.
  // Returns { plus: -1 | 0 | 1 | 2, mins: rough time in the air } or null without both times. f.plus (picked by hand) always wins.
  const hm = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : null; };
  window.flLanding = f => {
    const a = A[f.from], b = A[f.to], dep = hm(f.dep), arr = hm(f.arr); if (!a || !b || dep === null || arr === null) return null;
    const r = Math.PI / 180, h = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[2] - a[2]) * r / 2) ** 2, mi = 7917.6 * Math.asin(Math.sqrt(h));
    const usual = 40 + mi / 500 * 60, air = p => arr + p * 1440 - dep + (b[3] - a[3]) * 60; // minutes in the air if it lands p days later
    const auto = [0, 1, -1, 2].reduce((x, p) => Math.abs(air(p) - usual) < Math.abs(air(x) - usual) - 1 ? p : x, 0), plus = Number.isInteger(f.plus) ? f.plus : auto;
    return { plus, auto, mins: air(plus), usual };
  };
  // The maker keeps the airlines' own colors, only slightly softened. When two airlines in one log would look alike,
  // the later one takes the second color of its logo, or a clearly lighter or darker shade of its own color.
  const PLAIN = ["#a4524f", "#46618f", "#a9853f", "#3f7c80", "#4f7a5c", "#6f5a8c", "#7d6a58", "#5c6b73"];
  const SECOND = { "Air France": "#002157", LATAM: "#4a2f8a", ANA: "#00a0e0", "Copa Airlines": "#d3a21c", Aeroméxico: "#8a1230", "EVA Air": "#f08a1c", Lufthansa: "#f0ab00", Ryanair: "#e6b800",
    American: "#c8202f", Delta: "#0b2a5c", Southwest: "#2f4fb5", "Vietnam Airlines": "#c99a3a", "Thai Airways": "#d0a02e", "Turkish Airlines": "#5b6b7c", "Malaysia Airlines": "#1c4f9c", "Air China": "#1c3f8a", "China Eastern": "#d0202e",
    "Philippine Airlines": "#d8232a", "Singapore Airlines": "#14306b", "Virgin Atlantic": "#5b2a6e", Iberia: "#e8a800", "Garuda Indonesia": "#1f5fa8", IndiGo: "#3f8fd8", Icelandair: "#e0a800", "LOT Polish Airlines": "#6f8fc0" };
  const shade = (hex, dl = 0) => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l0 = (mx + mn) / 2, s0 = d ? d / (1 - Math.abs(2 * l0 - 1)) : 0;
    const h = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4, l = Math.min(.68, Math.max(.24, Math.min(.56, Math.max(.3, l0 * .72 + .14)) + dl)), s = Math.min(.64, s0 * .8), c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h % 2 - 1)), m = l - c / 2;
    return "#" + [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h) % 6].map(v => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join(""); };
  const lab = hex => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); // OKLab: distances match how different two colors look
    const l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b);
    return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; };
  const pickColor = (name, used) => {
    const own = L[name] ? L[name][1] : PLAIN[used.length % PLAIN.length], two = SECOND[name], options = [shade(own), ...(two ? [shade(two)] : []), ...[.14, -.12, .24].map(d => shade(own, d)), ...(two ? [shade(two, -.1), shade(two, .12)] : [])];
    const gap = c => Math.min(9, ...used.map(u => Math.hypot(...lab(u).map((v, i) => v - lab(c)[i]))));
    return options.find(c => gap(c) >= .1) || options.reduce((a, c) => gap(c) > gap(a) ? c : a);
  };
  // answers -> the FLIGHT_LOG object the yearly page reads
  window.buildFlightLog = S => {
    const flights = (S.flights || []).filter(f => A[f.from] && A[f.to] && f.d);
    const airports = {}, airlines = {};
    flights.forEach(f => {
      [f.from, f.to].forEach(c => { const [city, lat, lon, tz, dst] = A[c]; airports[c] = { city, lat, lon, tz, ...(dst === 0 ? { dst: false } : {}) }; });
      const n = f.air || "Airline"; if (!airlines[n]) airlines[n] = { ...(L[n] ? { code: L[n][0] } : {}), color: pickColor(n, Object.values(airlines).map(a => a.color)) };
    });
    // a trip that crosses the Pacific: keep longitudes continuous so the map doesn't wrap the long way round
    // (only when that actually makes the map narrower; a round-the-world year keeps the usual view)
    const lons = Object.values(airports).map(a => a.lon), span = l => Math.max(...l) - Math.min(...l);
    if (lons.length && span(lons) > 180 && span(lons.map(l => l < 0 ? l + 360 : l)) < span(lons)) Object.values(airports).forEach(a => { if (a.lon < 0) a.lon += 360; });
    return {
      year: +S.year || new Date().getFullYear(), name: (S.name || "").trim(), airports, airlines,
      footer: "Made with the flight log maker. Distances are great-circle miles between airports.",
      flights: flights.map(f => {
        const o = { d: f.d, from: f.from, to: f.to, air: f.air || "Airline" };
        if (f.no) o.no = f.no;
        if (f.dep) o.t = t12(f.dep) + (f.arr ? " → " + t12(f.arr) : "");
        const day = flLanding(f); if (day) o.plus = day.plus;
        return o;
      }),
    };
  };
  // answers <-> the text after "#a=" in a shared link (UTF-8 safe base64)
  // Compact form ("1" + URL-safe base64 of arrays) keeps share links short; older links (plain base64 JSON) still open.
  const b64 = t => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64 = t => decodeURIComponent(escape(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
  window.flEncode = S => "1" + b64(JSON.stringify([+S.year || 0, S.name || "", S.style || "", (S.flights || []).map(f => [f.d, f.from, f.to, f.air || "", f.no || "", f.dep || "", f.arr || "", ...(Number.isInteger(f.plus) ? [f.plus] : [])])]));
  window.flLink = (page, S) => { const e = flEncode(S); return `${page}${e.length > 1800 ? "#" : "?"}a=${e}`; }; // web hosts refuse very long addresses, but never see what follows "#"
  window.flDecode = s => {
    if (s[0] !== "1") return JSON.parse(unb64(s));
    const [year, name, style, fl] = JSON.parse(unb64(s.slice(1)));
    return { year, name, style: style || "americana", flights: fl.map(([d, from, to, air, no, dep, arr, plus]) => ({ d, from, to, air, no, dep, arr, ...(Number.isInteger(plus) && Math.abs(plus) < 3 ? { plus } : {}) })) };
  };

  // ---------- airline tags: a small cream ticket with the airline's name and a thin strip in its color ----------
  // flTag("Delta", "#9c6468", { w, h, attrs, edge }) -> an <svg>; long names wrap onto two lines
  const X = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  window.flTag = (name, color, { w = 160, h = 40, attrs = "", edge = "" } = {}) => {
    const c = /^#[0-9a-f]{6}$/i.test(color) ? color : "#6b7280", W = 40 * w / h, R = 5, mid = 7 + (W - 7) / 2; // drawn 40 units tall; the name is centered in the space beside the strip
    const room = W - 7 - 14, words = String(name).trim().split(/\s+/), wide = s => [...s].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? .92 : /[A-Z]/.test(ch) ? .7 : /[iljtfr' ]/.test(ch) ? .37 : .62), 0);
    let lines = [words.join(" ")], fs = Math.min(19, room / wide(lines[0]));
    for (let i = 1; i < words.length; i++) { const two = [words.slice(0, i).join(" "), words.slice(i).join(" ")], f = Math.min(14.5, room / Math.max(...two.map(wide))); if (f > fs * 1.12) { fs = f; lines = two; } }
    const edgePath = `M${R} 0 H${W - R} Q${W} 0 ${W} ${R} V${40 - R} Q${W} 40 ${W - R} 40 H${R} Q0 40 0 ${40 - R} V${R} Q0 0 ${R} 0 Z`;
    return `<svg class="atag" viewBox="0 0 ${W.toFixed(2)} 40" width="${w}" height="${h}" role="img" aria-label="${X(name)}" ${attrs}><path d="${edgePath}" fill="#fbf7ee" stroke="${edge || "#cfc6b6"}" stroke-width="1"/><path d="M${R} 0 H7 V40 H${R} Q0 40 0 ${40 - R} V${R} Q0 0 ${R} 0 Z" fill="${c}"/>`
      + lines.map((s, i) => `<text x="${mid.toFixed(2)}" text-anchor="middle" y="${(20 + fs * .35 + (i - (lines.length - 1) / 2) * fs * 1.08).toFixed(2)}" font-family="'IBM Plex Sans', 'Inter Tight', 'Instrument Sans', sans-serif" font-weight="600" font-size="${fs.toFixed(2)}" fill="#2b3147">${X(s)}</text>`).join("") + `</svg>`;
  };

  // ---------- sharing ----------
  // The Story picture: ask the picture page (in an iframe) to draw itself into a PNG.
  let pngReq = 0;
  window.flPngFromFrame = frame => new Promise((resolve, reject) => {
    const id = "png" + (++pngReq);
    const onMsg = async e => {
      if (!e.data || e.data.type !== "png" || e.data.id !== id) return;
      window.removeEventListener("message", onMsg);
      if (e.data.error) reject(new Error(e.data.error)); else resolve(await (await fetch(e.data.url)).blob());
    };
    window.addEventListener("message", onMsg);
    frame.contentWindow.postMessage({ type: "export", id }, "*");
  });
  // Phones and tablets can hand a picture straight to Instagram, Facebook, Threads or LINE through the share menu.
  const canShareFile = file => !!(navigator.canShare && navigator.canShare({ files: [file] }))
    && (/iPhone|iPad|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)));
  const saveFile = file => { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); };
  const popup = href => window.open(href, "_blank", "noopener,width=640,height=680");
  const linkTo = (kind, url, text) => ({
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    threads: `https://www.threads.net/intent/post?text=${encodeURIComponent(text + " " + url)}`,
    line: `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  })[kind];
  const NAMES = { instagram: "Instagram", facebook: "Facebook", threads: "Threads", line: "LINE", email: "Email" };
  const ICON = {
    instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.9" cy="7.1" r="1" fill="currentColor" stroke="none"/>',
    facebook: '<path transform="translate(12 12) scale(1.3) translate(-12 -12.6)" d="M13.5 20v-6.6h2.3l.4-2.7h-2.7V9c0-.8.3-1.4 1.4-1.4h1.4V5.2c-.3 0-1.1-.1-2.1-.1-2.1 0-3.4 1.2-3.4 3.5v2.1H8.4v2.7h2.4V20" fill="currentColor" stroke="none"/>',
    threads: '<path d="M16.6 11.2c-.5-2.6-2.3-3.7-4.4-3.7-2.6 0-4.4 1.9-4.4 4.6 0 2.8 1.9 4.6 4.5 4.6 2.2 0 3.9-1.3 3.9-3.3 0-1.7-1.3-2.7-3.4-2.7-1.6 0-2.7.8-2.7 2 0 1.1.9 1.8 2.1 1.8 1.6 0 2.6-1.1 2.8-3.3"/><path d="M12.2 20c-4.9 0-7.7-3.1-7.7-8s2.9-8 7.7-8c3.6 0 6 1.6 7 4.6"/>',
    line: '<path d="M12 4.5c-4.7 0-8 2.9-8 6.6 0 3.3 2.6 5.7 6.4 6.4l-.4 2.5 3.3-2.3c3.8-.3 6.7-3 6.7-6.6 0-3.7-3.3-6.6-8-6.6z"/><path d="M8 9.6v3.4h1.8M11 9.6V13M13 13V9.6l2.4 3.4V9.6" stroke-width="1.4"/>',
    email: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
    copy: '<path d="M10 14a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1-1"/>',
    save: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/>',
    more: '<circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  };
  const buttons = list => list.map(([k, n]) => `<button type="button" class="sh sh-${k}" data-sh="${k}" aria-label="${n.replace(/ ⬇$/, "")}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ""}</svg></span><span class="lb">${n.replace(/ ⬇$/, "")}</span></button>`).join("");
  const setLabel = (b, t) => { const l = b.querySelector(".lb"); if (l) l.textContent = t; };

  // 1) Post to social media in one click. Facebook, Threads and LINE open their own post window with a link to the log
  //    (no saving). Instagram has no web posting, so on a phone it opens the share menu with the picture; on a computer it explains.
  const mobile = () => /iPhone|iPad|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  window.flPictureBar = (el, { getBlob, fileName, info, say }) => {
    el.innerHTML = buttons([["instagram", "Instagram"], ["facebook", "Facebook"], ["threads", "Threads"], ["line", "LINE"], ["save", "Save"]]);
    // draw the picture ahead of time (when a finger or pointer reaches the buttons) so sharing it is instant
    let ready = null, readyFor = "";
    const prepare = () => { const key = info().url; if (readyFor !== key) { readyFor = key; ready = getBlob().then(b => new File([b], fileName(), { type: "image/png" })); ready.catch(() => { readyFor = ""; }); } return ready; };
    ["pointerenter", "touchstart", "focusin"].forEach(ev => el.addEventListener(ev, () => { if (mobile()) prepare(); }, { passive: true }));
    el.addEventListener("click", async e => {
      const b = e.target.closest("[data-sh]"); if (!b || b.disabled) return;
      const k = b.dataset.sh, { url, text } = info(); say("");
      if (k === "facebook" || k === "threads" || k === "line") { popup(linkTo(k, url, text)); say(`${NAMES[k]} opened with your flight log link ready to post.`); return; }
      if (k === "instagram" && !mobile()) { say("Instagram only lets you post from its phone app. Open this page on your phone and tap Instagram, then choose Story."); return; }
      const label = b.querySelector(".lb").textContent; b.disabled = true; setLabel(b, "Preparing…");
      try {
        const file = await prepare();
        if (k === "instagram") {
          if (!canShareFile(file)) { saveFile(file); say("Picture saved ✓ Open Instagram and add it to your Story."); return; }
          try { await navigator.share({ files: [file] }); say("Choose Instagram, then Story or Post."); }
          catch (err) { if (err.name === "NotAllowedError") say("Your picture is ready. Tap Instagram again."); else if (err.name !== "AbortError") say("Sharing was blocked; try Save picture instead."); }
        } else { saveFile(file); say("Saved ✓ 1080 × 1920 PNG, the size of an Instagram or Facebook Story."); }
      } catch (err) { say("Sorry, the picture couldn't be created in this browser. Try Chrome or Safari."); }
      finally { b.disabled = false; setLabel(b, label); }
    });
  };

  // Email: pick where to write it — Gmail, Outlook or Yahoo open a ready-to-send message in a new browser tab;
  // "Mail app" uses the computer's or phone's own mail app.
  const emailMenu = (btn, subject, body) => {
    const old = document.querySelector(".mailmenu"); if (old) { old.remove(); if (old.dataset.for === "1" && btn.dataset.open === "1") { btn.dataset.open = ""; return; } }
    const su = encodeURIComponent(subject), bo = encodeURIComponent(body);
    const opts = [
      ["Gmail", `https://mail.google.com/mail/?view=cm&fs=1&su=${su}&body=${bo}`],
      ["Outlook", `https://outlook.live.com/mail/0/deeplink/compose?subject=${su}&body=${bo}`],
      ["Yahoo Mail", `https://compose.mail.yahoo.com/?subject=${su}&body=${bo}`],
      ["Mail app", `mailto:?subject=${su}&body=${bo}`],
    ];
    const m = document.createElement("div");
    m.className = "mailmenu"; m.dataset.for = "1"; m.setAttribute("role", "menu");
    m.innerHTML = `<span>Send the email with</span>` + opts.map(([n, h]) => `<a role="menuitem" href="${h}"${h.startsWith("mailto") ? "" : ' target="_blank" rel="noopener"'}>${n}</a>`).join("");
    btn.closest(".share").insertAdjacentElement("afterend", m); btn.dataset.open = "1";
    m.querySelector("a").focus();
    const close = ev => { if (ev.type === "keydown" ? ev.key === "Escape" : !m.contains(ev.target) && !btn.contains(ev.target)) { m.remove(); btn.dataset.open = ""; document.removeEventListener("click", close, true); document.removeEventListener("keydown", close); } };
    m.addEventListener("click", () => setTimeout(() => { m.remove(); btn.dataset.open = ""; }, 0));
    setTimeout(() => { document.addEventListener("click", close, true); document.addEventListener("keydown", close); }, 0);
  };

  // 2) Invite friends to make their own flight log (shares the maker, not your flights).
  window.flInviteBar = (el, { say }) => {
    const url = new URL("./", location.href.split("?")[0].split("#")[0]).href, text = "Make your own flight log and Instagram Story from this year's flights ✈";
    el.innerHTML = buttons([["facebook", "Facebook"], ["threads", "Threads"], ["line", "LINE"], ["email", "Email"], ["copy", "Copy link"]]) + (navigator.share ? buttons([["more", "More…"]]) : "");
    el.addEventListener("click", async e => {
      const b = e.target.closest("[data-sh]"); if (!b) return;
      const k = b.dataset.sh;
      if (k === "email") emailMenu(b, "Make your own flight log", text + "\n\n" + url);
      else if (k === "copy") { try { await navigator.clipboard.writeText(url); say("Link copied ✓ Send it to a friend."); } catch (err) { prompt("Copy this link:", url); } }
      else if (k === "more") { try { await navigator.share({ title: "Make your own flight log", text, url }); } catch (err) {} }
      else popup(linkTo(k, url, text));
    });
  };
  window.FL_SHARE_CSS = `.share{display:flex;flex-wrap:wrap;gap:14px 10px;align-items:flex-start}
.share .sh{display:grid;justify-items:center;gap:6px;width:68px;padding:0;border:0;background:none;cursor:pointer;color:inherit;font:500 12px/1.2 var(--body,system-ui);text-align:center}
.share .sh .ic{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;color:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08),0 6px 14px rgba(20,30,50,.12);transition:transform .15s ease,box-shadow .15s ease}
.share .sh svg{width:24px;height:24px}
.share .sh .lb{opacity:.82}
.share .sh:hover .ic{transform:translateY(-2px);box-shadow:0 2px 4px rgba(0,0,0,.08),0 10px 20px rgba(20,30,50,.16)}
.share .sh:focus-visible{outline:none}.share .sh:focus-visible .ic{outline:2px solid #e8a33a;outline-offset:3px}
.share .sh:disabled{cursor:default}.share .sh:disabled .ic{opacity:.55}
.sh-instagram .ic{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285aeb 90%)}
.sh-facebook .ic{background:#1877f2}.sh-threads .ic{background:#111}.sh-line .ic{background:#06c755}
.sh-email .ic{background:#6b7a90}.sh-copy .ic{background:#e8a33a;color:#1d2b4a}.sh-save .ic{background:#1d2b4a}
.sh-more .ic{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}
.mailmenu{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(107,122,144,.12);font:500 13px var(--body,system-ui)}
.mailmenu span{width:100%;opacity:.75;font-size:12px}
.mailmenu a{padding:7px 14px;border-radius:999px;background:#6b7a90;color:#fff;text-decoration:none;font-weight:600}
.mailmenu a:hover{background:#56657b}.mailmenu a:focus-visible{outline:2px solid #e8a33a;outline-offset:2px}
@media (prefers-reduced-motion: reduce){.share .sh .ic{transition:none}}`;
})();
