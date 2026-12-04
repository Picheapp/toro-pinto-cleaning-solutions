'use strict';
// Spanish (Puerto Rico) versions of the seeded catalog. Everything stays editable in Admin.
module.exports = {
  categories: {
    'residential-cleaning': ['Limpieza Residencial', 'Lavado a presión de casas, marquesinas y patios — solo exterior.'],
    'commercial-cleaning': ['Limpieza Comercial', 'Locales, estacionamientos y gasolineras impecables para tus clientes.'],
    'restaurant-kitchen': ['Limpieza Industrial', 'Lavado a presión exterior para restaurantes, locales de comida rápida y sitios industriales.'],
    'recurring-cleaning': ['Limpieza Recurrente', 'Programa y olvídate: servicio semanal, quincenal o mensual con ahorros.'],
    specialized: ['Servicios Especializados', 'Lavado suave de techos, remoción de grafiti, cristales y otros trabajos especiales.'],
  },
  services: {
    'house-wash': ['Lavado Exterior de Casa', 'Lavado suave y a presión que remueve moho, algas y suciedad de paredes, fachadas y molduras sin dañar la pintura.', ['Lavado suave seguro para pintura y revestimientos', 'Remueve moho, algas y suciedad de la calle', 'Plantas y ventanas protegidas', 'Equipo móvil completo — traemos nuestra propia agua']],
    'driveway-patio': ['Lavado a Presión de Aceras y Terrazas', 'Limpieza a presión que restaura concreto, adoquines, aceras de piscina y marquesina.', ['Tratamiento localizado para manchas de aceite y óxido', 'Bordes y juntas detalladas', 'Ideal antes de sellar o pintar', 'Superficies residenciales y comerciales']],
    storefront: ['Lavado de Fachadas y Aceras Comerciales', 'La primera impresión de tu negocio empieza en la acera. Removemos limo y suciedad de fachadas, aceras, entradas y escaleras exteriores con la presión adecuada para cada superficie.', ['Horarios temprano en la mañana y fuera de horas', 'Remoción de chicle y manchas', 'Planes de mantenimiento recurrente', 'Equipos con licencia y seguro']],
    'parking-lot': ['Limpieza de Estacionamientos y Pavimento', 'Lavamos a presión estacionamientos, carriles de acceso y áreas de carga para remover la suciedad acumulada por el tránsito diario. Si hay manchas de aceite o grasa, evaluamos su condición y cotizamos el tratamiento por separado.', ['Limpiadores de superficie para áreas grandes', 'Manchas de aceite y grasa evaluadas y cotizadas por separado', 'Limpieza de área de zafacones disponible', 'Recuperación de agua bajo petición']],
    'gas-station': ['Limpieza de Gasolineras y Fascias', 'Lavamos a presión las islas y el pavimento en el área de las bombas. También limpiamos las fascias de la marquesina. El tratamiento de manchas de aceite y grasa se cotiza por separado.', ['Lavado a presión de islas y pavimento (desde $0.18 por pie cuadrado)', 'Limpieza de fascias de la marquesina', 'Tratamiento de manchas de aceite y grasa cotizado por separado', 'Horarios nocturnos y de fin de semana']],
    'recurring-commercial': ['Plan de Limpieza Exterior Recurrente', 'Mantén limpias las entradas, aceras y áreas de mayor tráfico de tu negocio con lavados programados cada 2, 4 o 6 meses. Te visitamos sin costo, revisamos contigo las áreas que quieres incluir y te recomendamos una frecuencia según el tráfico y la suciedad que se acumula.', ['Lavados programados cada 2, 4 o 6 meses', 'Visita sin costo para revisar las áreas que quieres incluir', 'Frecuencia recomendada según el tráfico y la suciedad acumulada', 'Precio por visita según las áreas y la frecuencia que elijas']],
    'fast-food': ['Limpieza Exterior de Restaurantes', 'Atendemos cadenas de comida rápida y restaurantes locales. Lavamos a presión áreas de servi-carro, estacionamiento y las aceras que rodean el local. Limpiamos la fachada y los cristales. Trabajamos en horario nocturno de ser necesario.', ['Áreas de servi-carro, estacionamiento y aceras alrededor del local', 'Aceras y carril del servi-carro desde $0.18 por pie cuadrado de concreto', 'Limpieza de fachada y cristales', 'Trabajo en horario nocturno de ser necesario']],
    'roof-soft-wash': ['Lavado Suave para Comercios', 'Limpiamos a baja presión techos, fachadas y superficies delicadas en gasolineras, restaurantes de comida rápida y otros comercios. Trabajamos con paneles de aluminio compuesto (ACM), revestimientos de vinilo y rótulos iluminados.', ['Lavado suave a baja presión en techos, fachadas y superficies delicadas', 'Paneles de aluminio compuesto (ACM), revestimientos de vinilo y rótulos iluminados', 'Para gasolineras, restaurantes de comida rápida y otros comercios', 'Cotización según el área, la altura y el acceso']],
    graffiti: ['Remoción de Chicles y Grafiti', 'Removemos chicles pegados en aceras, entradas y carriles de servi-carro. También tratamos grafiti y salpicaduras de pintura en concreto, mampostería y metal. Escogemos el método según la superficie y su acabado.', ['Remoción de chicles en aceras, entradas y carriles de servi-carro', 'Grafiti y salpicaduras de pintura en concreto, mampostería y metal', 'Método escogido según la superficie y su acabado', 'Cotización gratis con fotos']],
    'window-glass': ['Limpieza de Cristales', 'Limpiamos los cristales exteriores de vitrinas, fachadas y puertas de entrada, tanto principales como laterales. Usamos un cepillo suave y enjuagamos con agua desionizada para que el cristal seque sin rayas ni manchas de agua.', ['Vitrinas, fachadas y puertas de entrada principales y laterales', 'Cepillo suave y enjuague con agua desionizada', 'Seca sin rayas ni manchas de agua', 'Cotización según la cantidad y el tamaño de los cristales']],
    'dumpster-area': ['Limpieza de Tangón y Área de Basura', 'Lavamos en detalle el exterior del tangón, el piso de concreto a su alrededor, las paredes y los portones de acceso. El tangón permanece en su lugar mientras limpiamos todas las superficies accesibles.', ['Exterior del tangón, piso de concreto, paredes y portones de acceso', 'El tangón permanece en su lugar durante la limpieza', 'Grasa y suciedad removidas de todas las superficies accesibles', 'Cotización según el tamaño del área y la acumulación de grasa y suciedad']],
    'solar-panels': ['Limpieza de Paneles Fotovoltaicos', 'Limpiamos paneles fotovoltaicos (solares) para remover el polvo, la suciedad y los residuos que se acumulan en el cristal. Usamos métodos suaves que son seguros para los paneles y su cableado.', ['Remueve polvo, suciedad y residuos del cristal de los paneles', 'Métodos suaves seguros para paneles y cableado', 'Residencias y comercios', 'Cotización según la cantidad de paneles y el acceso al techo']],
  },
  addons: {
    'Gutter rinse': 'Enjuague de canaletas', 'Oil / rust stain treatment': 'Tratamiento de manchas de aceite / óxido', 'Protective sealant': 'Sellador protector',
    'Graffiti spot treatment': 'Tratamiento localizado de grafiti', 'Dumpster pad cleaning': 'Limpieza del área de zafacones', 'Gum removal': 'Remoción de chicle',
    'Rust stain removal': 'Remoción de manchas de óxido',
  },
  products: {
    'all-purpose-cleaner': ['Limpiador Multiuso Pro', 'Concentrado sin rayas que corta la suciedad diaria en topes, pisos y paredes. Aroma agradable y suave.', { '32 oz spray': '32 oz con atomizador', '1 gallon': '1 galón', '5 gallon pail': 'Cubeta de 5 galones' }, 'Limpiadores'],
    'heavy-duty-degreaser': ['Desengrasante de Uso Rudo', 'Desengrasante de fuerza profesional para parrillas, pisos de garaje, motores y cocinas comerciales.', { '1 gallon': '1 galón', '5 gallon pail': 'Cubeta de 5 galones' }, 'Limpiadores'],
    'glass-cleaner': ['Limpiador de Cristales Sin Rayas', 'Limpiador de cristales y espejos sin amoníaco que seca transparente.', { '32 oz spray': '32 oz con atomizador', '1 gallon': '1 galón' }, 'Limpiadores'],
    'floor-cleaner': ['Limpiador de Pisos Ecológico', 'Limpiador de pisos a base de plantas, seguro para losa, vinilo, laminado y madera sellada.', { '1 gallon': '1 galón' }, 'Limpiadores'],
    'surface-sanitizer': ['Desinfectante de Superficies en Atomizador', 'Atomizador desinfectante de acción rápida para superficies de mucho contacto en cocinas y áreas de servicio de comida.', { '24 oz spray': '24 oz con atomizador' }, 'Limpiadores'],
    'microfiber-cloths': ['Paquete de Paños de Microfibra', 'Paños de microfibra sin pelusa y ultra absorbentes. Lavables y reutilizables.', { '6-pack': 'Paquete de 6', '12-pack': 'Paquete de 12' }, 'Herramientas'],
    'window-squeegee-kit': ['Kit Profesional de Escobilla para Ventanas', 'Escobilla de acero inoxidable con goma, manga lavadora y mango extensible.', { 'Standard kit': 'Kit estándar' }, 'Herramientas'],
    'pro-cleaning-bucket-kit': ['Kit de Cubeta de Limpieza Pro', 'Cubeta de uso rudo con exprimidor, cepillo y esponja — todo para pisos y paredes.', { 'Standard kit': 'Kit estándar' }, 'Herramientas'],
  },
  plans: {
    Plus: ['5% de descuento en cada servicio', 'Re-chequeo gratis de estimados', 'Promociones exclusivas para miembros'],
    Premium: ['10% de descuento en cada servicio', 'Prioridad al programar', 'Promociones exclusivas para miembros', 'Un extra gratis por trimestre'],
    Elite: ['15% de descuento en cada servicio', 'Prioridad al programar', 'Jefe de equipo dedicado', 'Un extra gratis cada mes'],
  },
  gallery: {
    'Driveway & wall wash': ['Lavado de marquesina y pared', 'Ilustración — reemplaza con fotos de tus trabajos en Admin → Contenido'],
    'Patio & entry restoration': ['Restauración de patio y entrada', 'Ilustración — reemplaza con fotos de tus trabajos en Admin → Contenido'],
  },
};
