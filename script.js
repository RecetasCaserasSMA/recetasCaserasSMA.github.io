
function mostrarReceta(nombre) {
    const recetaCompleta = document.getElementById('receta-completa');
    const titulo = document.getElementById('titulo-receta');
    const contenido = document.getElementById('contenido-receta');

    if (nombre === 'tarta') {
        titulo.textContent = "Tarta de Manzana";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>2 manzanas grandes</li>
                <li>1 taza de azúcar</li>
                <li>1 taza de harina</li>
                <li>2 huevos</li>
                <li>1 cucharadita de canela</li>
                <li>1/2 taza de aceite</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Pelar y cortar las manzanas en rodajas finas.</li>
                <li>Batir los huevos con el azúcar.</li>
                <li>Agregar el aceite, la harina y la canela. Mezclar bien.</li>
                <li>Incorporar las manzanas.</li>
                <li>Verter en un molde y hornear 40 minutos a 180°C.</li>
            </ol>
        `;

    } else if (nombre === 'torta-chocolate') {
        titulo.textContent = "Torta de Chocolate";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>200 g de chocolate negro</li>
                <li>150 g de manteca</li>
                <li>1 taza de azúcar</li>
                <li>4 huevos</li>
                <li>1 taza de harina</li>
                <li>1 cucharadita de polvo de hornear</li>
                <li>1 pizca de sal</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Derretir el chocolate junto con la manteca a baño maría.</li>
                <li>Batir los huevos con el azúcar hasta que estén espumosos.</li>
                <li>Incorporar el chocolate derretido a la mezcla de huevos.</li>
                <li>Agregar la harina, el polvo de hornear y la sal, mezclando suavemente.</li>
                <li>Verter en un molde enmantecado y enharinado.</li>
                <li>Hornear a 180°C durante 30-35 minutos.</li>
            </ol>
        `;

    } else if (nombre === 'pesto') {
        titulo.textContent = "Pasta al Pesto";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>200g de pasta (a elección)</li>
                <li>2 tazas de albahaca fresca</li>
                <li>1/2 taza de queso parmesano</li>
                <li>1/3 taza de nueces o piñones</li>
                <li>1 diente de ajo</li>
                <li>1/2 taza de aceite de oliva</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Cocinar la pasta según las instrucciones del paquete.</li>
                <li>Licuar albahaca, ajo, nueces, queso y aceite hasta obtener una salsa cremosa.</li>
                <li>Mezclar la pasta con el pesto y servir caliente.</li>
            </ol>
        `;

    } else if (nombre === 'empanadas') {
        titulo.textContent = "Empanadas Argentinas";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>500g de carne picada</li>
                <li>2 cebollas grandes</li>
                <li>1 pimiento rojo</li>
                <li>3 huevos duros</li>
                <li>Aceitunas verdes picadas</li>
                <li>Comino, pimentón, sal y pimienta</li>
                <li>Masa para empanadas</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Saltear la cebolla y el pimiento en una sartén con aceite.</li>
                <li>Agregar la carne y cocinar hasta que esté dorada.</li>
                <li>Condimentar con comino, pimentón, sal y pimienta.</li>
                <li>Dejar enfriar y añadir los huevos duros picados y las aceitunas.</li>
                <li>Rellenar las tapas de empanadas y cerrar.</li>
                <li>Hornear a 200°C durante 20-25 minutos.</li>
            </ol>
        `;

    } else if (nombre === 'quinoa') {
        titulo.textContent = "Ensalada de Quinoa";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>1 taza de quinoa</li>
                <li>2 tazas de agua</li>
                <li>1 tomate</li>
                <li>1 pepino</li>
                <li>1/2 cebolla morada</li>
                <li>Jugo de 1 limón</li>
                <li>2 cucharadas de aceite de oliva</li>
                <li>Sal y pimienta a gusto</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Enjuagar la quinoa y cocinarla en 2 tazas de agua durante 15 minutos.</li>
                <li>Dejar enfriar.</li>
                <li>Picar el tomate, pepino y cebolla.</li>
                <li>Mezclar todo en un bowl.</li>
                <li>Agregar el jugo de limón, aceite, sal y pimienta. Mezclar bien.</li>
            </ol>
        `;

    } else if (nombre === 'tacos') {
        titulo.textContent = "Tacos";
        contenido.innerHTML = `
            <h3>Ingredientes:</h3>
            <ul>
                <li>8 tortillas de maíz</li>
                <li>300g de carne de res o pollo</li>
                <li>1 cebolla</li>
                <li>1 tomate</li>
                <li>Lechuga</li>
                <li>Salsa a elección</li>
                <li>Sal, pimienta y comino</li>
            </ul>
            <h3>Preparación:</h3>
            <ol>
                <li>Saltear la carne con cebolla y condimentos.</li>
                <li>Calentar las tortillas.</li>
                <li>Armar los tacos con carne, tomate, lechuga y salsa.</li>
                <li>Servir calientes.</li>
            </ol>
        `;
    }
   else if (nombre === 'flan') {
    titulo.textContent = "Flan Casero";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 litro de leche</li>
            <li>6 huevos</li>
            <li>200 g de azúcar</li>
            <li>1 cucharadita de esencia de vainilla</li>
            <li>Azúcar extra para el caramelo</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>En una sartén, derretir el azúcar extra hasta que se forme un caramelo dorado. Verterlo en un molde para flan y cubrir la base.</li>
            <li>En un bowl, batir los huevos con el azúcar hasta que se integren bien.</li>
            <li>Agregar la leche y la esencia de vainilla. Mezclar sin batir demasiado.</li>
            <li>Verter la mezcla en el molde acaramelado.</li>
            <li>Cocinar a baño maría en horno precalentado a 180°C durante aproximadamente 45-50 minutos.</li>
            <li>Dejar enfriar, refrigerar al menos 4 horas, y desmoldar con cuidado.</li>
        </ol>
    `;
}
  else if (nombre === 'budin-banana') {
    titulo.textContent = "Budín de Banana";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>3 bananas maduras</li>
            <li>2 huevos</li>
            <li>1 taza de azúcar</li>
            <li>1/2 taza de aceite</li>
            <li>1 1/2 taza de harina</li>
            <li>1 cucharadita de polvo de hornear</li>
            <li>1 cucharadita de esencia de vainilla</li>
            <li>1 pizca de sal</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Precalentar el horno a 180°C.</li>
            <li>Aplastar las bananas con un tenedor.</li>
            <li>Batir huevos con azúcar y aceite.</li>
            <li>Agregar las bananas, la vainilla y mezclar.</li>
            <li>Incorporar la harina, polvo de hornear y la sal, mezclando suavemente.</li>
            <li>Verter en un molde enmantecado y enharinado.</li>
            <li>Hornear por 40 minutos o hasta que al pinchar, salga limpio.</li>
        </ol>
    `;
}
else if (nombre === 'panqueques') {
    titulo.textContent = "Panqueques";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 taza de harina</li>
            <li>1 taza de leche</li>
            <li>2 huevos</li>
            <li>1 cucharada de azúcar</li>
            <li>1 pizca de sal</li>
            <li>Manteca para cocinar</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar harina, azúcar y sal.</li>
            <li>Agregar huevos y leche poco a poco, batiendo para evitar grumos.</li>
            <li>Dejar reposar 10 minutos.</li>
            <li>Calentar sartén con manteca y verter un poco de mezcla formando una capa fina.</li>
            <li>Cocinar hasta que se dore un lado, dar vuelta y cocinar el otro lado.</li>
            <li>Servir con dulce de leche, miel o fruta fresca.</li>
        </ol>
    `;
}
  else if (nombre === 'muffins-arandanos') {
    titulo.textContent = "Muffins de Arándanos";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 1/2 taza de harina</li>
            <li>3/4 taza de azúcar</li>
            <li>1/2 cucharadita de sal</li>
            <li>2 cucharaditas de polvo de hornear</li>
            <li>1/3 taza de aceite vegetal</li>
            <li>1 huevo</li>
            <li>1/3 taza de leche</li>
            <li>1 taza de arándanos frescos o congelados</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Precalentar el horno a 180°C y preparar molde para muffins con pirotines.</li>
            <li>Mezclar harina, azúcar, sal y polvo de hornear.</li>
            <li>En otro bowl batir huevo, aceite y leche.</li>
            <li>Agregar la mezcla líquida a la seca y mezclar suavemente.</li>
            <li>Incorporar los arándanos con cuidado.</li>
            <li>Llenar los moldes 3/4 de su capacidad.</li>
            <li>Hornear por 20-25 minutos o hasta que al pinchar, salga limpio.</li>
        </ol>
    `;
}
  else if (nombre === 'tortilla-papas') {
    titulo.textContent = "Tortilla de Papas";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>4 papas medianas</li>
            <li>1 cebolla grande</li>
            <li>5 huevos</li>
            <li>Sal y pimienta al gusto</li>
            <li>Aceite para freír</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Pelar y cortar las papas en rodajas finas.</li>
            <li>Freír las papas y la cebolla en abundante aceite hasta que estén tiernas.</li>
            <li>Batir los huevos y mezclar con las papas y cebolla escurridas.</li>
            <li>Salpimentar al gusto.</li>
            <li>Verter la mezcla en una sartén antiadherente y cocinar a fuego medio.</li>
            <li>Dar vuelta con ayuda de un plato y cocinar el otro lado.</li>
            <li>Servir caliente o fría, ideal para acompañar con ensalada.</li>
        </ol>
    `;
}
  else if (nombre === 'ensalada-cesar') {
    titulo.textContent = "Ensalada César";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 lechuga romana</li>
            <li>100g de croutons</li>
            <li>50g de queso parmesano rallado</li>
            <li>2 filetes de anchoa (opcional)</li>
            <li>1 diente de ajo</li>
            <li>1 huevo</li>
            <li>2 cucharadas de jugo de limón</li>
            <li>1/2 taza de aceite de oliva</li>
            <li>Sal y pimienta al gusto</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Para el aderezo, triturar ajo, anchoas, huevo y jugo de limón.</li>
            <li>Batir agregando aceite de oliva en forma de hilo hasta emulsionar.</li>
            <li>Lavar y cortar la lechuga en trozos.</li>
            <li>Mezclar la lechuga con el aderezo, croutons y queso parmesano.</li>
            <li>Servir inmediatamente para evitar que se ablande la lechuga.</li>
        </ol>
    `;
}
  else if (nombre === 'pollo-horno') {
    titulo.textContent = "Pollo al Horno con Hierbas";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 pollo entero troceado</li>
            <li>2 dientes de ajo picados</li>
            <li>2 ramas de romero</li>
            <li>2 ramas de tomillo</li>
            <li>3 cucharadas de aceite de oliva</li>
            <li>Sal y pimienta al gusto</li>
            <li>1 limón cortado en cuartos</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Precalentar el horno a 200°C.</li>
            <li>Mezclar el ajo, romero, tomillo, aceite, sal y pimienta.</li>
            <li>Frotar el pollo con la mezcla y colocar los cuartos de limón dentro del pollo.</li>
            <li>Colocar en una bandeja para horno y cocinar por 1 hora o hasta que esté dorado y cocido.</li>
            <li>Dejar reposar 10 minutos antes de servir.</li>
        </ol>
    `;
}
else if (nombre === 'brownies') {
    titulo.textContent = "Brownies Caseros";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>200 g de chocolate negro</li>
            <li>150 g de manteca</li>
            <li>1 taza de azúcar</li>
            <li>3 huevos</li>
            <li>1 taza de harina</li>
            <li>1 cucharadita de esencia de vainilla</li>
            <li>1 pizca de sal</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Derretir el chocolate con la manteca a baño maría.</li>
            <li>Batir los huevos con el azúcar y la vainilla hasta que estén espumosos.</li>
            <li>Agregar la mezcla de chocolate derretido.</li>
            <li>Incorporar la harina y la sal con movimientos suaves.</li>
            <li>Verter en un molde y hornear a 180°C por 25-30 minutos.</li>
        </ol>
    `;
}
  else if (nombre === 'pizza') {
    titulo.textContent = "Pizza Casera";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>500 g de harina</li>
            <li>300 ml de agua tibia</li>
            <li>10 g de levadura seca</li>
            <li>2 cucharadas de aceite de oliva</li>
            <li>1 cucharadita de sal</li>
            <li>Salsa de tomate, queso mozzarella y toppings a elección</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar harina, levadura, sal y agua. Amasar hasta obtener una masa elástica.</li>
            <li>Dejar reposar tapada por 1 hora hasta que duplique su tamaño.</li>
            <li>Estirar la masa, colocar salsa, queso y toppings.</li>
            <li>Hornear a 220°C por 15-20 minutos o hasta que esté dorada.</li>
        </ol>
    `;
}
else if (nombre === 'crepes') {
    titulo.textContent = "Crepes Dulces";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 taza de harina</li>
            <li>2 huevos</li>
            <li>1 taza de leche</li>
            <li>1 cucharada de azúcar</li>
            <li>1 pizca de sal</li>
            <li>Manteca para la sartén</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar harina, huevos, leche, azúcar y sal hasta obtener una mezcla líquida y sin grumos.</li>
            <li>Calentar una sartén antiadherente y poner un poco de manteca.</li>
            <li>Verter un cucharón pequeño y mover la sartén para cubrir toda la base.</li>
            <li>Cocinar 1-2 minutos por cada lado hasta que estén doradas.</li>
            <li>Rellenar con frutas, dulce de leche o lo que prefieras.</li>
        </ol>
    `;
}
else if (nombre === 'chocotorta') {
    titulo.textContent = "Chocotorta";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>400 g de galletitas de chocolate (tipo Chocolinas)</li>
            <li>400 g de dulce de leche</li>
            <li>400 g de queso crema</li>
            <li>Café o leche para mojar las galletitas</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar el queso crema con el dulce de leche hasta formar una crema.</li>
            <li>Mojar las galletitas en café o leche rápidamente.</li>
            <li>Formar capas alternando galletitas y crema.</li>
            <li>Refrigerar al menos 4 horas antes de servir.</li>
        </ol>
    `;
}
else if (nombre === 'canelones-verdura') {
    titulo.textContent = "Canelones de Verdura";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>12 placas de pasta para canelones</li>
            <li>300 g de espinaca cocida y picada</li>
            <li>250 g de ricota</li>
            <li>1 cebolla picada</li>
            <li>200 ml de salsa de tomate</li>
            <li>Queso rallado para gratinar</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Saltear la cebolla, mezclar con la espinaca y la ricota.</li>
            <li>Rellenar las placas de pasta con la mezcla y enrollar.</li>
            <li>Colocar en una fuente, cubrir con salsa de tomate y queso rallado.</li>
            <li>Hornear a 180°C por 30 minutos hasta gratinar.</li>
        </ol>
    `;
}
else if (nombre === 'mousse-limon') {
    titulo.textContent = "Mousse de Limón";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 lata de leche condensada</li>
            <li>1 lata de crema de leche</li>
            <li>1/2 taza de jugo de limón</li>
            <li>Ralladura de limón (opcional)</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar la leche condensada con la crema y el jugo de limón.</li>
            <li>Verter en copas y refrigerar al menos 4 horas.</li>
            <li>Decorar con ralladura de limón antes de servir.</li>
        </ol>
    `;
}
else if (nombre === 'milanesas-soja') {
    titulo.textContent = "Milanesas de Soja";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>1 taza de soja texturizada</li>
            <li>2 huevos</li>
            <li>1 diente de ajo picado</li>
            <li>Pan rallado</li>
            <li>Sal, pimienta y condimentos a gusto</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Hidratar la soja en agua caliente por 15 minutos y escurrir bien.</li>
            <li>Mezclar con ajo, sal, pimienta y un huevo batido.</li>
            <li>Formar milanesas, pasar por huevo y pan rallado.</li>
            <li>Cocinar al horno, sartén o freír hasta dorar.</li>
        </ol>
    `;
}
else if (nombre === 'trufas-chocolate') {
    titulo.textContent = "Trufas de Chocolate";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>200 g de galletitas (tipo María o Chocolinas)</li>
            <li>3 cucharadas de cacao en polvo</li>
            <li>5 cucharadas de leche condensada</li>
            <li>Granitas o coco rallado para decorar</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Triturar las galletitas hasta hacerlas polvo.</li>
            <li>Mezclar con el cacao y la leche condensada hasta lograr una masa.</li>
            <li>Formar bolitas y pasar por coco o granitas.</li>
            <li>Refrigerar 1 hora antes de servir.</li>
        </ol>
    `;
}
else if (nombre === 'fideos-blancos') {
    titulo.textContent = "Fideos con Salsa Blanca y Jamón";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>200 g de fideos</li>
            <li>2 cucharadas de manteca</li>
            <li>2 cucharadas de harina</li>
            <li>2 tazas de leche</li>
            <li>100 g de jamón cocido picado</li>
            <li>Sal, pimienta y nuez moscada</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Cocinar los fideos y reservar.</li>
            <li>Derretir la manteca, agregar la harina y cocinar un minuto.</li>
            <li>Agregar la leche de a poco, mezclando hasta que espese.</li>
            <li>Agregar el jamón y condimentar.</li>
            <li>Mezclar con los fideos y servir caliente.</li>
        </ol>
    `;
}
else if (nombre === 'cookies') {
    titulo.textContent = "Cookies con Chips de Chocolate";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>100 g de manteca</li>
            <li>100 g de azúcar</li>
            <li>1 huevo</li>
            <li>1 cucharadita de esencia de vainilla</li>
            <li>150 g de harina</li>
            <li>1/2 cucharadita de polvo de hornear</li>
            <li>100 g de chips de chocolate</li>
            <li>Pizca de sal</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Batir la manteca con el azúcar hasta formar una crema.</li>
            <li>Agregar el huevo y la vainilla, y mezclar bien.</li>
            <li>Incorporar la harina tamizada con el polvo de hornear y la sal.</li>
            <li>Agregar los chips de chocolate y mezclar.</li>
            <li>Formar bolitas con la masa y colocarlas en una bandeja enmantecada o con papel manteca.</li>
            <li>Hornear a 180°C durante 10-12 minutos o hasta que estén doradas en los bordes.</li>
        </ol>
    `;
}
else if (nombre === 'hamburguesas') {
    titulo.textContent = "Hamburguesas Caseras";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>500 g de carne picada</li>
            <li>1 huevo</li>
            <li>2 cucharadas de pan rallado</li>
            <li>1/2 cebolla picada fina (opcional)</li>
            <li>1 diente de ajo picado</li>
            <li>Sal y pimienta a gusto</li>
            <li>Pan de hamburguesa, lechuga, tomate, queso, etc.</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Mezclar la carne con el huevo, pan rallado, cebolla, ajo, sal y pimienta.</li>
            <li>Formar hamburguesas del tamaño deseado.</li>
            <li>Cocinar en una sartén o parrilla caliente, 3-4 minutos por lado.</li>
            <li>Calentar los panes y armar con los ingredientes que prefieras.</li>
            <li>Servir calientes acompañadas de papas o ensalada.</li>
        </ol>
    `;
}
else if (nombre === 'fideos-tuco') {
    titulo.textContent = "Fideos con Tuco Casero";
    contenido.innerHTML = `
        <h3>Ingredientes:</h3>
        <ul>
            <li>200 g de fideos</li>
            <li>1 cebolla picada</li>
            <li>1 diente de ajo</li>
            <li>250 g de carne picada</li>
            <li>400 g de puré de tomate</li>
            <li>Sal, pimienta, orégano</li>
            <li>Queso rallado (opcional)</li>
        </ul>
        <h3>Preparación:</h3>
        <ol>
            <li>Cocinar los fideos según el paquete y reservar.</li>
            <li>Saltear la cebolla y el ajo picado en una sartén con aceite.</li>
            <li>Agregar la carne y cocinar hasta dorar.</li>
            <li>Incorporar el puré de tomate y condimentar.</li>
            <li>Cocinar 10-15 minutos y servir sobre los fideos. Agregar queso si querés.</li>
        </ol>
    `;
}


    recetaCompleta.classList.remove('oculto');
    recetaCompleta.scrollIntoView({ behavior: 'smooth' });
}

function cerrarReceta() {
    const recetaCompleta = document.getElementById('receta-completa');
    recetaCompleta.classList.add('oculto');
}

function enviarReceta() {
    const input = document.querySelector('#contacto input');
    const receta = input.value.trim();

    if (receta) {
        alert("¡Gracias por compartir tu receta: " + receta + "!");
        input.value = "";
    } else {
        alert("Por favor, escribe una receta antes de enviarla.");
    }
}

function filtrarRecetas() {
    const input = document.getElementById('buscador').value.toLowerCase();
    const recetasDestacadas = document.querySelectorAll('#recetas .receta');
    const recetasOcultas = document.querySelectorAll('#recetas-ocultas .receta');
    const contenedorOcultas = document.getElementById('recetas-ocultas');

    let hayCoincidenciasOcultas = false;

    recetasDestacadas.forEach(receta => {
        const titulo = receta.querySelector('h3').textContent.toLowerCase();
        receta.style.display = titulo.includes(input) ? 'block' : 'none';
    });

    recetasOcultas.forEach(receta => {
        const titulo = receta.querySelector('h3').textContent.toLowerCase();
        const coincide = titulo.includes(input);
        receta.style.display = coincide ? 'block' : 'none';
        if (coincide) hayCoincidenciasOcultas = true;
    });

    if (input && hayCoincidenciasOcultas) {
        contenedorOcultas.style.display = 'block';
    } else {
        contenedorOcultas.style.display = 'none';
    }
}
function agregarAFavoritos(nombreReceta) {
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    if (!favoritos.includes(nombreReceta)) {
        favoritos.push(nombreReceta);
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
        alert(nombreReceta + ' se agregó a tus favoritos.');
    } else {
        alert(nombreReceta + ' ya está en tus favoritos.');
    }
}

function mostrarFavoritos() {
    const favoritosDiv = document.getElementById('recetas-favoritas');
    const contenedor = document.getElementById('contenedor-favoritos');

    // Ocultamos el resto (opcional)
    document.getElementById('lista-recetas').classList.add('oculto');
    document.getElementById('recetas-ocultas').classList.add('oculto');
    document.getElementById('receta-completa').classList.add('oculto');

    favoritosDiv.classList.remove('oculto');
    contenedor.innerHTML = '';

    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    if (favoritos.length === 0) {
        contenedor.innerHTML = '<p>No has agregado recetas a favoritos aún.</p>';
        return;
    }

    const ul = document.createElement('ul');
    favoritos.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        ul.appendChild(li);
    });

    contenedor.appendChild(ul);
}
function mostrarFavoritos() {
    const favoritosDiv = document.getElementById('recetas-favoritas');
    const contenedor = document.getElementById('contenedor-favoritos');

    // Ocultar otras secciones
    document.getElementById('lista-recetas').classList.add('oculto');
    document.getElementById('recetas-ocultas').classList.add('oculto');
    document.getElementById('receta-completa').classList.add('oculto');

    favoritosDiv.classList.remove('oculto');
    contenedor.innerHTML = '';

    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    if (favoritos.length === 0) {
        contenedor.innerHTML = '<p>No has agregado recetas a favoritos aún.</p>';
        return;
    }

    favoritos.forEach(nombre => {
        const item = document.createElement('div');
        item.classList.add('favorito');

        item.innerHTML = `
            <span>${nombre}</span>
            <button onclick="eliminarFavorito('${nombre}')">🗑️ Quitar</button>
        `;

        contenedor.appendChild(item);
    });
}
