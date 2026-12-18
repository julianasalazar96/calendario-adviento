/*
  EDITA TUS SORPRESAS AQUÍ ❤️
  - Cambia el texto de cada día.
  - Para una foto, pon image: "imagenes/foto-10.jpg"
  - Para un video/canción, agrega link: "https://..."
  - Deja image o link vacío si no lo necesitas.
  - Guarda el archivo y vuelve a publicar la página para que los cambios se vean en el enlace.
*/
const CALENDAR_CONFIG = {
  year: 2026,
  timeZone: "America/Bogota",
  title: "Calendario de Adviento",
  subtitle: "15 días llenos de mucho amor",
  gifts: [
    { day: 10, time: "06:00", title: "Nuestro mes", message: "Quería que el primer día fuera el día de nuestro mes, tenerte en mi vida ha sido una de las mejores cosas que me han pasado, gracias por darle luz a mi vida, TE AMO. Vamos a celebrar haciendo lo que tanto nos gusta, como empezamos. ❤️", image: "imagenes-nosotros.jpeg", link: "", linkText: "" },
    { day: 11, time: "09:30", title: "Una canción para ti", message: "Esta canción me hace pensar en que tu siempre vas a ser el mejor lugar para estar, no importa el dia, ni el lugar, si estamos lejos o cerca, tu siempre vas a ser mi lugar favorito, mi hogar siempre va a ser donde sea que estes tu, TE AMO y no veo la hora de tener una vida junto a ti", image: "", link: "https://open.spotify.com/track/5rYS63g3KKshTaKPhyeHj6?si=6fXI7ZjSRNCOoMeb0cEgVQ&utm_source=copy-link", linkText: "Escuchar la canción" },
    { day: 12, time: "17:00", title: "Una sorpresa", message: "¡Hoy toca sorpresa! Una de las cosas que amo es consentirte, esto era algo que querías hace unos días, además de que tienes una obsesion por tener los pies suavecitosss, disfrutalo, TE AMOOOO, te amo, te amooooooooooooooo, T E A M O", image: "", link: "", linkText: "" },
    { day: 13, time: "08:00", title: "Una sorpresa", message: "¡Hoy toca sorpresa otra vezzzz! Esta es la forma correcta de ir al gimnasio llegando a los 30, además de que tiene muchos beneficios para entrenar, siempre quiero cuidarte mi princesa lindaaaaa.", image: "", link: "", linkText: "" },
    { day: 14, time: "11:00", title: "10 cosas que amo de ti", message: `1. La forma en la que me amas
      2. Esa boquita tan hermosaaa
      3. Lo que eres conmigo cuando estamos juntas
      4. Lo mucho que me cuidas
      5. Todo lo que haces para ser mejor para nuestra relación
      6. Las ganas con las que haces las cosas
      7. Todo lo que te esfuerzas para ser mejor cada día, en lo personal, en lo profesional, en estar bien para ti
      8. La forma en la que cuidadas y amas a las personas que te rodean
      9. La capacidad que tienes de reinventarte, de encontrar el camino así te sientas perdida
      10. Como me miras con esos ojitos tan hermososss

      Gracias por hacer mis días más felices, por llegar a mi vida, te eligiría en todas mis vidas

      Te amo muchísimo. ❤️`, image: "", link: "", linkText: "" },
    { 
      day: 15,
      time: "09:30",
      title: "Nuestra historia en fotos",
      message: "Un pedacito de nuestra historia❤️",
      images: [
        "imagenes-foto1.jpeg",
        "imagenes-foto2.jpeg",
        "imagenes-foto4.jpeg",
        "imagenes-foto3.jpeg",
        "imagenes-foto5.jpeg",
        "imagenes-foto7.jpeg",
        "imagenes-foto6.jpeg",
        "imagenes-foto12.jpeg",
        "imagenes-foto8.jpeg",
        "imagenes-foto9.jpeg",
        "imagenes-foto11.jpeg",
        "imagenes-foto13.jpeg",
        "imagenes-foto10.jpeg"
      ],
      link: "",
      linkText: ""
    },
    {
      day: 16,
      time: "09:30",
      title: "¿Qué tanto conoces a tu novia?",
      message: "Donde no saques 10/10 vamos teniendo un problemita serio",
      quiz: [
        {
          question: "Si pudiera comer con cualquier persona del mundo, ¿a quién elegiría?",
          options: [
            "Sascha Fitness",
            "Sara Landry",
            "Mi noooooviiiaaaa herrrrmosa",
            "Adri Zip"
          ],
          answer: 2
        },
        {
          question: "Si pudiera eliminar una cosa del planeta, ¿qué eliminaría?",
          options: [
            "La papaya",
            "Las cucarachas",
            "El mondongo",
            "Las personas que caminan lento"
          ],
          answer: 1
        },
        {
          question: "Si solo pudiera tomar una cosa durante un mes, ¿qué elegiría?",
          options: [
            "Coca Cola Zero con hielo",
            "Agua",
            "Limonada",
            "Cerveza"
          ],
          answer: 0
        },
        {
          question: "¿Qué es lo que más disfruto hacer contigo?",
          options: [
            "Viajar",
            "Arruncharnos",
            "Salir a comer",
            "Simplemente estar juntas"
          ],
          answer: 3
        },
        {
          question: "¿Qué cosa me puede hacer perder la paciencia más rápido?",
          options: [
            "Que lleguen tarde",
            "Que me cambien los planes",
            "Que no me escuchen",
            "Que las cosas no salgan como esperaba"
          ],
          answer: 3
        },
        {
          question: "Si me metieran a la carcel, ¿cuál sería la razón?",
          options: [
            "Robarme algo",
            "Hacer algo impulsivo",
            "Matar a alguien",
            "Pegarle a un policia"
          ],
          answer: 1
        },
        {
          question: "¿Qué es lo primero que hago cuando tengo un día libre?",
          options: [
            "Hacer ejercicio",
            "Dormir hasta tarde",
            "Ver television",
            "Organizar"
          ],
          answer: 0
        },
        {
          question: "¿Qué me cuesta más?",
          options: [
            "Pedir ayuda",
            "Expresar lo que siento",
            "Responder los mensajes",
            "Todas las anteriores"
          ],
          answer: 3
        },
        {
          question: "¿Qué me parece más provocador?",
          options: [
            "Una caricia inesperada",
            "Una mirada intensa",
            "Un susurro y un beso al oído",
            "Un beso inesperado"
          ],
          answer: 2
        },
        {
          question: "¿Qué cosa me hace sentir que estoy aprovechando la vida?",
          options: [
            "Comprar ropa",
            "Descansar",
            "Viajar",
            "Trabajar"
          ],
          answer: 2
        }
      ],
      link: "",
      linkText: ""
    },
    { day: 17, time: "09:00", title: "Mi parte favorita", message: "Mi parte favorita de cualquier día es compartirlo contigo, estar contigo. Nos vemos a las 3:30 en Semilla Cafe Coworking Calle 39 C #73-7. Para que nos tomemos un cafecito y trabajemos juntas", image: "", link: "", linkText: "" },
    { day: 18, time: "10:00", title: "Un deseo para nosotras", message: `Mi deseo es que algún día la distancia deje de ser parte de nuestra historia y podamos construir ese hogar que tantas veces hemos imaginado. Que llegue el momento en el que despertar juntas, compartir los días buenos y también los difíciles, hacer planes de último minuto o simplemente estar en silencio abrazadas sea parte de nuestra cotidianidad.

Quiero que sigamos descubriendo lugares, sumando viajes, conociendo el mundo y creando recuerdos que algún día nos hagan sonreír al recordarlos. Pero, más que todos los destinos que nos esperan, deseo que nunca perdamos eso tan bonito que hemos encontrado la una en la otra: esa tranquilidad y esa complicidad de poder ser nosotras mismas, disfrutar de las pequeñas cosas y sentir que estamos exactamente donde queremos estar.

No sé cómo ni cuándo se irán dando todos esos planes, pero sí sé que quiero seguir construyéndolos contigo. Porque no se trata solamente de todos los lugares a los que quiero ir, sino de que quiero vivirlos a tu lado. Y, al final, mi lugar favorito no será ningún destino, sino el lugar al que podamos llamar hogar y que construyamos juntas. No importa el destino desde que sea contigo, a todo si. TE AMOOO MI AMOOOOOR ❤️`, image: "", link: "", linkText: "" },
    { day: 19, time: "06:00", title: "Un momento para nosotras", message: "Hoy tenemos un momento para nosotras dos, por fiiin, amo compartir todos los espacios contigo pero no hay nada que disfrute más que estar cerquita de ti, solo tu y yo, así que vamos a ir a un Airbnb en Carrera 68A #47-08, tiene jacuzzi, es demasiado central, para que antes hagamos todas las vueltas y luego ir, la entrada es desde las 3 pm, podemos cocinar si quieres entonces antecitos podemos hacer un mini mercadito", image: "", link: "", linkText: "" },
    { day: 20, time: "06:00", title: "Desayuno juntas", message: "Hoy como hace mucho no lo hago, te voy a hacer un desayuno para consentirte, TE AMOOO MI VIDA LINDA❤️", image: "", link: "", linkText: "" },
    { day: 21, time: "08:00", title: "Cine", message: "Valido para una entrada a cine para ver Avengers Doomsday. Para mi acompañarte a ver esta pelicula significa mucho, se cuanto te gusta, este año estuviste preparandome para este momento y soy feliz de poder compartir tus gustos contigo. TE AMOOOO", image: "", link: "", linkText: "" },
    { day: 22, time: "10:00", title: "Un momento para nosotros", message: "Hoy quiero que hagamos algo que nos encante a los dos.", image: "", link: "", linkText: "" },
    { day: 23, time: "10:00", title: "Casi Navidad", message: "Mañana es Navidad, pero mi regalo favorito sigue siendo tenerte en mi vida.", image: "", link: "", linkText: "" },
    { day: 24, time: "10:00", title: "Feliz Navidad, mi amor", message: "Gracias por hacer mi vida más bonita. Que esta sea una de muchas Navidades juntos. Te amo. ❤️", image: "", link: "", linkText: "" }
  ]
};
