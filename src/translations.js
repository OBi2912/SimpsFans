export const translations = {
    en: {
        // API Definitions
        api_gender_male: 'Male',
        api_gender_female: 'Female',
        api_status_alive: 'Alive',
        api_status_deceased: 'Deceased',
        api_status_unknown: 'Unknown',
        // Header
        nav_characters: 'Characters',
        nav_episodes: 'Episodes',
        nav_locations: 'Locations',
        nav_pagination: 'Pagination Docs',
        nav_shop: 'Gift Shop',

        // Characters List
        char_title: 'Springfield Citizens',
        char_subtitle: 'Discover the vibrant characters from the iconic series. Click a citizen to view their detailed profile!',
        char_loading: 'Loading Citizens...',
        char_occupation: 'Occupation',
        char_age: 'Age',
        char_gender: 'Gender',
        char_unknown: 'Unknown',
        char_status: 'Status',

        // Character Detail
        char_back: 'Back to Springfield',
        char_birthdate: 'Birthdate',
        char_first_ep: '📺 First Episode',
        char_first_sh: '🎬 First Short',
        char_season: 'Season',
        char_ep: 'Ep',
        char_quotes: 'Famous Quotes',

        // Shop
        shop_title: 'Kwik-E-Mart Gift Shop',
        shop_subtitle: '"Thank you, come again!" - Grab your exclusive Springfield souvenir sets before they run out!',
        shop_add: 'Add to Cart',
        shop_added: 'Added',
        shop_to_cart: 'to cart!',
        shop_bestseller: 'Bestseller',
        shop_limited: 'Limited Edition',
        shop_premium: 'Premium',
        shop_new: 'New',

        // Shop Items
        shop_item_1_title: 'Homer Simpson "D\'oh!" Classic Mug',
        shop_item_1_desc: 'Start your morning with a classic Homer mug. Guaranteed to make donuts taste better, mmm... donuts.',

        shop_item_2_title: 'Bart "Eat My Shorts" Skateboard Deck',
        shop_item_2_desc: 'Premium maple wood deck featuring Bart. Perfect for cruising through Springfield or grinding rails.',

        shop_item_3_title: 'Marge & Maggie Blue Hair Care Kit',
        shop_item_3_desc: 'Get that towering blue look. Includes ultra-hold hairspray and a pacifier.',

        shop_item_4_title: 'Krusty The Clown Burger Spatula',
        shop_item_4_desc: 'Hey hey, kids! Flip burgers like Krusty himself. "100% genuine clown-approved plastic!"',

        shop_item_5_title: 'Mr. Burns "Excellent" Executive Pen',
        shop_item_5_desc: 'Real gold-plated fountain pen. Feel the power of the nuclear plant owner in your hand.',

        shop_item_6_title: 'Apu Kwik-E-Mart Exclusive Squishee Cup',
        shop_item_6_desc: 'Reusable tumbler for your squishees. Thank you, come again!',

        shop_item_7_title: 'Ned Flanders "Okely Dokely" Sweater',
        shop_item_7_desc: 'Stay warm and friendly in this green sweater. Perfect for chilly winter days next door!',

        shop_item_8_title: 'Lisa Simpson Saxophone Replica',
        shop_item_8_desc: 'Display this mini replica of Lisa\'s favorite instrument. Bleeding Gums Murphy approved.',

        // Episodes
        ep_title: 'The Simpsons Episodes',
        ep_subtitle: 'Browse the complete catalog of episodes from over three decades of television! Click an episode for the full synopsis.',
        ep_loading: 'Loading Episodes...',
        ep_aired: 'Aired',
        ep_synopsis: 'Synopsis',

        // Locations
        loc_title: 'Springfield Locations',
        loc_subtitle: 'Take a tour through iconic spots from The Simpsons! Explore 742 Evergreen Terrace, Kwik-E-Mart, and beyond.',
        loc_loading: 'Exploring Map...',
        loc_function: 'Function',
        loc_town: 'Town',
        loc_overview: 'Location Overview',
        loc_explore: 'Explore',
        loc_back: 'Back to Locations',

        // Cart & UI
        cart_title: 'Your Cart',
        cart_empty: 'Your cart is emptier than Homer\'s head!',
        cart_total: 'Total',
        cart_checkout: 'Proceed to Checkout',
        of: 'of',

        // Checkout
        checkout_header: 'Checkout',
        checkout_shipping: 'Shipping Information',
        checkout_payment: 'Payment Method',
        checkout_name: 'Full Name',
        checkout_email: 'Email Address',
        checkout_card: 'Credit / Debit Card',
        checkout_paypal: 'PayPal',
        checkout_cod: 'Cash on Delivery (Duff Coupons)',
        checkout_card_number: 'Card number',
        checkout_card_expiry: 'Expiry (MM/YY)',
        checkout_card_cvv: 'CVV',
        checkout_paypal_email: 'PayPal email',
        checkout_fill_contact: 'Please provide your name and a valid email',
        checkout_err_card: 'Invalid card details',
        checkout_err_paypal: 'Invalid PayPal email',
        checkout_place_order: 'Place Order',
        checkout_processing: 'Processing...',
        checkout_back: 'Back to Cart',
        checkout_success: 'Order Successful!',
        checkout_success_desc: 'Woo-hoo! Your Springfield souvenirs are on the way. Check your email for confirmation.',
        checkout_close: 'Close Window',
        cart_remove: 'Remove',
        cart_items: 'items',
        prev: 'Prev',
        next: 'Next',
        page: 'Page',

        // Footer
        footer_live: 'Live Interactive',
        footer_quote: '"Mmm... souvenir gifts... *drooling*"',
        footer_copy: 'The Simpsons Fan Site & Shop OBi Devs. Data provided by The Simpsons API.',

        // Pagination Guide
        pg_title: 'Understanding Pagination',
        pg_subtitle: 'Learn how to efficiently navigate through large datasets across The Simpsons API.',
        pg_how: 'How Pagination Works',
        pg_how_desc: 'All endpoints that return lists (characters, episodes, locations) implement automatic pagination to improve performance and make it easier to navigate through large amounts of data. Each page contains exactly 20 items.',
        pg_params: 'Query Parameters',
        pg_page_desc: 'Specifies which page of results to retrieve.',
        pg_default: 'Default value',
        pg_valid_range: 'Valid range',
        pg_range_val: '1 to total pages',
        pg_items_page: 'Items per page',
        pg_items_val: '20 (fixed)',
        pg_meta: 'Response Metadata',
        pg_meta_desc: 'Every paginated response includes navigation metadata:',
        pg_count: 'Total number of items across all pages',
        pg_pages: 'Total number of pages available',
        pg_next_desc: 'URL for the next page (null if on last page)',
        pg_prev_desc: 'URL for the previous page (null if on first page)',
        pg_tips: 'Navigation Tips',
        pg_tip_1: 'Use the next and prev URLs for automatic navigation',
        pg_tip_2: 'Check pages to know the total number of pages available',
        pg_tip_3: 'Each page always contains exactly 20 items (this cannot be customized)'
    },
    es: {
        // API Definitions
        api_gender_male: 'Masculino',
        api_gender_female: 'Femenino',
        api_status_alive: 'Vivo',
        api_status_deceased: 'Fallecido',
        api_status_unknown: 'Desconocido',
        // Header
        nav_characters: 'Personajes',
        nav_episodes: 'Episodios',
        nav_locations: 'Ubicaciones',
        nav_pagination: 'Paginación',
        nav_shop: 'Tienda',

        // Characters List
        char_title: 'Ciudadanos de Springfield',
        char_subtitle: '¡Descubre los vibrantes personajes de la icónica serie. Haz clic en un ciudadano para ver su perfil!',
        char_loading: 'Cargando Ciudadanos...',
        char_occupation: 'Ocupación',
        char_age: 'Edad',
        char_gender: 'Género',
        char_unknown: 'Desconocido',
        char_status: 'Estado',

        // Character Detail
        char_back: 'Volver a Springfield',
        char_birthdate: 'Fecha Nacimiento',
        char_first_ep: '📺 Primer Episodio',
        char_first_sh: '🎬 Primer Corto',
        char_season: 'Temporada',
        char_ep: 'Ep',
        char_quotes: 'Citas Famosas',

        // Shop
        shop_title: 'Tienda Kwik-E-Mart',
        shop_subtitle: '¡Gracias, vuelva pronto! - ¡Agarra tus recuerdos exclusivos antes de que se agoten!',
        shop_add: 'Añadir al Carrito',
        shop_added: 'Añadido',
        shop_to_cart: 'al carrito!',
        shop_bestseller: 'Más Vendido',
        shop_limited: 'Edición Limitada',
        shop_premium: 'Premium',
        shop_new: 'Nuevo',

        // Shop Items
        shop_item_1_title: 'Taza Clásica "¡D\'oh!" de Homer Simpson',
        shop_item_1_desc: 'Empieza tu mañana con esta taza clásica. Garantizada para hacer que las donas sepan mejor.',

        shop_item_2_title: 'Tabla de Skate "Multiplícate por Cero" de Bart',
        shop_item_2_desc: 'Tabla de abedul premium. Perfecta para recorrer Springfield.',

        shop_item_3_title: 'Kit de Cuidado de Cabello Azul Marge',
        shop_item_3_desc: 'Consigue ese look azul imponente. Incluye laca de ultra duración y un chupete.',

        shop_item_4_title: 'Espátula de Krusty el Payaso',
        shop_item_4_desc: '¡Hey hey niños! Dale la vuelta a las hamburguesas como el propio Krusty.',

        shop_item_5_title: 'Pluma Ejecutiva "Excelente" Sr. Burns',
        shop_item_5_desc: 'Bolígrafo chapado en oro real. Siente el inmenso poder corporativo.',

        shop_item_6_title: 'Vaso Fresisuis Apu Kwik-E-Mart',
        shop_item_6_desc: 'Vaso reutilizable para las bebidas heladas. ¡Gracias, vuelva pronto!',

        shop_item_7_title: 'Suéter "Perfectirijillo" Ned Flanders',
        shop_item_7_desc: 'Mantente abrigado en invierno junto al "vecinirijillo".',

        shop_item_8_title: 'Saxofón Réplica de Lisa Simpson',
        shop_item_8_desc: 'Siente y practica el jazz con la réplica del instrumento favorito de Lisa.',

        // Episodes
        ep_title: 'Episodios de Los Simpson',
        ep_subtitle: '¡Explora el catálogo completo de episodios de más de tres décadas! Haz clic para la sinopsis.',
        ep_loading: 'Cargando Episodios...',
        ep_aired: 'Emitido',
        ep_synopsis: 'Sinopsis',

        // Locations
        loc_title: 'Ubicaciones',
        loc_subtitle: '¡Haz un recorrido por lugares icónicos de Los Simpson! Explora 742 Evergreen Terrace y más.',
        loc_loading: 'Explorando Mapa...',
        loc_function: 'Función',
        loc_town: 'Ciudad',
        loc_overview: 'Resumen de Ubicación',
        loc_explore: 'Explorar',
        loc_back: 'Volver a Ubicaciones',

        // Cart & UI
        cart_title: 'Tu Carrito',
        cart_empty: '¡Tu carrito está más vacío que la cabeza de Homer!',
        cart_total: 'Total',
        cart_checkout: 'Continuar al Pago',
        of: 'de',

        // Checkout
        checkout_header: 'Finalizar Compra',
        checkout_shipping: 'Información de Envío',
        checkout_payment: 'Método de Pago',
        checkout_name: 'Nombre Completo',
        checkout_email: 'Correo Electrónico',
        checkout_card: 'Tarjeta de Crédito / Débito',
        checkout_paypal: 'PayPal',
        checkout_cod: 'Pago en Entrega (Cupones Duff)',
        checkout_card_number: 'Número de tarjeta',
        checkout_card_expiry: 'Expiración (MM/AA)',
        checkout_card_cvv: 'CVV',
        checkout_paypal_email: 'Correo PayPal',
        checkout_fill_contact: 'Por favor proporciona nombre y correo válido',
        checkout_err_card: 'Datos de tarjeta inválidos',
        checkout_err_paypal: 'Correo PayPal inválido',
        checkout_place_order: 'Realizar Pedido',
        checkout_processing: 'Procesando...',
        checkout_back: 'Volver al Carrito',
        checkout_success: '¡Pedido Exitoso!',
        checkout_success_desc: '¡Wii-ju! Tus recuerdos de Springfield están en camino. Revisa tu correo para la confirmación.',
        checkout_close: 'Cerrar Ventana',
        cart_remove: 'Eliminar',
        cart_items: 'artículos',
        prev: 'Ant',
        next: 'Sig',
        page: 'Página',

        // Footer
        footer_live: 'Interactivo en Vivo',
        footer_quote: '"Mmm... regalos de recuerdo... *babeando*"',
        footer_copy: 'Sitio Fan y Tienda de Los Simpson OBi Devs. Datos de The Simpsons API.',

        // Paginacion
        pg_title: 'Entendiendo la Paginación',
        pg_subtitle: 'Aprende a navegar eficientemente grandes conjuntos de datos usando The Simpsons API.',
        pg_how: 'Cómo Funciona la Paginación',
        pg_how_desc: 'Todos los puntos de acceso que devuelven listas (personajes, episodios, ubicaciones) implementan paginación automática. Cada página contiene exactamente 20 elementos.',
        pg_params: 'Parámetros de Consulta',
        pg_page_desc: 'Especifica qué página de resultados se debe recuperar.',
        pg_default: 'Valor predeterminado',
        pg_valid_range: 'Rango válido',
        pg_range_val: '1 hasta el total de páginas',
        pg_items_page: 'Elementos por página',
        pg_items_val: '20 (fijo)',
        pg_meta: 'Metadatos de Respuesta',
        pg_meta_desc: 'Cada respuesta paginada incluye metadatos de navegación:',
        pg_count: 'Número total de elementos en todas las páginas',
        pg_pages: 'Número total de páginas disponibles',
        pg_next_desc: 'Enlace para avanzar a la siguiente (null en la ultima)',
        pg_prev_desc: 'Enlace para retroceder (null en la primera)',
        pg_tips: 'Consejos de Navegación',
        pg_tip_1: 'Usa next y prev para automatizar la solicitud continua.',
        pg_tip_2: 'Verifica pages para saber el tope límite exacto a renderizar.',
        pg_tip_3: 'Nunca superara 20 elementos la petición devuelta (inmune).'
    }
};
