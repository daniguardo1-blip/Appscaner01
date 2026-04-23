import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, MessageCircle, Send } from 'lucide-react-native';
import { useLanguage } from '@/lib/LanguageContext';
import { usePetProfile } from '@/lib/PetProfileContext';

export default function PetQuestions() {
  const router = useRouter();
  const { language } = useLanguage();
  const { petProfile, loading: profileLoading } = usePetProfile();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateContextualAnswer = (userQuestion: string, lang: string): string => {
    const q = userQuestion.toLowerCase();
    const isSpanish = lang === 'es';

    if (q.includes('correa') || q.includes('pasear') && (q.includes('gato') || q.includes('cat'))) {
      return isSpanish
        ? `Lo primero: no es necesario. Los gatos son felices en casa si tienen juguetes, rascadores y entretenimiento.\n\nDicho esto, algunos gatos sí disfrutan salir con arnés, especialmente razas activas como bengalíes o siameses. Pero depende totalmente de la personalidad de tu gato.\n\nSi quieres intentarlo:\n- Usa arnés específico para gatos (nunca collar)\n- Déjale que se acostumbre en casa varios días antes\n- Empieza con salidas muy cortas a zonas tranquilas\n- Que marque él el ritmo, sin forzar nada\n- Si ves orejas hacia atrás, cola erizada o maullidos, hay estrés y mejor no insistir\n\nTen en cuenta:\n- Perros sueltos o ruidos fuertes pueden asustarlo mucho\n- Una vez que salga, puede querer hacerlo siempre y generar ansiedad\n- Riesgo de parásitos y enfermedades del exterior\n\nUna alternativa más segura: ventanas con vistas a pájaros o un catio (espacio exterior cerrado).\n\nResumen: solo si tu gato muestra interés real y no se estresa. Si no, es mejor dejarlo tranquilo en casa.`
        : `First thing: it's not necessary. Cats are happy at home if they have toys, scratching posts, and entertainment.\n\nThat said, some cats do enjoy going out with a harness, especially active breeds like Bengals or Siamese. But it totally depends on your cat's personality.\n\nIf you want to try:\n- Use a cat-specific harness (never a collar)\n- Let them get used to it at home for several days first\n- Start with very short outings in quiet areas\n- Let them set the pace, don't force anything\n- If you see ears back, puffed tail, or meowing, there's stress and better not to insist\n\nKeep in mind:\n- Loose dogs or loud noises can frighten them badly\n- Once they go out, they may always want to and develop anxiety\n- Risk of parasites and outdoor diseases\n\nA safer alternative: windows with bird views or a catio (enclosed outdoor space).\n\nSummary: only if your cat shows real interest and doesn't stress out. If not, better to leave them relaxed at home.`;
    }

    if (q.includes('bamb') || (q.includes('planta') && (q.includes('come') || q.includes('vomit')))) {
      return isSpanish
        ? `Es bastante común que los gatos mordisqueen plantas, incluido el bambú. Te explico lo que está pasando:\n\nPor qué comen plantas:\nAlgunos gatos buscan fibra vegetal de forma instintiva. En la naturaleza, los felinos ingieren pequeñas cantidades de hierba o plantas cuando cazan presas herbívoras. Puede ser por aburrimiento, curiosidad o para ayudar a expulsar bolas de pelo.\n\nSobre el bambú:\nEl bambú verdadero (Bambusoideae) generalmente no es tóxico para gatos, pero puede irritar el estómago si lo ingieren en cantidad. Lo que muchas veces llamamos "bambú de la suerte" (Dracaena) sí puede ser tóxico y causar vómitos, salivación excesiva o debilidad.\n\nVómitos ocasionales:\nSi tu gato vomita ocasionalmente después de comer la planta pero por lo demás está bien (come normal, juega, no tiene diarrea), probablemente sea solo una irritación gástrica leve. Los gatos tienen un reflejo de vómito bastante sensible.\n\nCuándo preocuparse:\nSi el vómito es frecuente (varias veces al día), hay sangre, tu gato está decaído, no come, o muestra otros síntomas, deberías consultar con tu veterinario.\n\nQué hacer:\nColoca la planta fuera de su alcance. Ofrécele hierba gatera o plantas específicas para gatos que son seguras y ayudan con la digestión. Enriquece su entorno con juguetes y actividades para reducir el aburrimiento.\n\nSi los vómitos continúan incluso sin acceso a la planta, es mejor que lo revise un veterinario para descartar otras causas.`
        : `It's quite common for cats to nibble on plants, including bamboo. Here's what's happening:\n\nWhy they eat plants:\nSome cats instinctively seek plant fiber. In nature, felines ingest small amounts of grass or plants when hunting herbivorous prey. It can be due to boredom, curiosity, or to help expel hairballs.\n\nAbout bamboo:\nTrue bamboo (Bambusoideae) is generally not toxic to cats, but can irritate the stomach if ingested in quantity. What we often call "lucky bamboo" (Dracaena) can be toxic and cause vomiting, excessive salivation, or weakness.\n\nOccasional vomiting:\nIf your cat vomits occasionally after eating the plant but is otherwise fine (eating normally, playing, no diarrhea), it's probably just mild gastric irritation. Cats have a quite sensitive vomiting reflex.\n\nWhen to worry:\nIf vomiting is frequent (several times a day), there's blood, your cat is lethargic, not eating, or showing other symptoms, you should consult your veterinarian.\n\nWhat to do:\nPlace the plant out of reach. Offer cat grass or specific plants for cats that are safe and help with digestion. Enrich their environment with toys and activities to reduce boredom.\n\nIf vomiting continues even without access to the plant, it's best to have it checked by a veterinarian to rule out other causes.`;
    }

    if (q.includes('cariño') || q.includes('afecto') || q.includes('poco cariñoso') || q.includes('no me quiere') || q.includes('affection') || q.includes('not affectionate')) {
      return isSpanish
        ? `Cada mascota tiene su propia personalidad, y el nivel de cariño puede variar mucho entre individuos. Aquí te doy algunos consejos para fortalecer vuestro vínculo:\n\nRespeta su personalidad:\nAlgunas mascotas son naturalmente más independientes. No fuerces el contacto físico si no lo buscan. Cada animal tiene sus propios límites y preferencias.\n\nJuego interactivo:\nDedica 15-20 minutos diarios a jugar con juguetes que le gusten. El juego crea vínculos positivos y refuerza la confianza mutua.\n\nRutinas predecibles:\nLas mascotas se sienten más seguras con rutinas. Mantén horarios similares para alimentación, juego y descanso.\n\nRefuerzo positivo:\nPremia con snacks o caricias cuando se acerque voluntariamente a ti. Nunca castigues cuando busque distancia.\n\nLenguaje corporal:\nAprende a leer sus señales. A veces muestran afecto de formas sutiles: ronroneos suaves, parpadeos lentos en gatos, cola relajada en perros.\n\nPaciencia:\nConstruir confianza lleva tiempo, especialmente si es un animal adoptado o ha tenido experiencias previas negativas.\n\nCuándo consultar:\nSi notas un cambio repentino en su comportamiento (de cariñoso a distante), podría indicar malestar o dolor, y sería recomendable una revisión veterinaria.`
        : `Every pet has their own personality, and affection levels can vary greatly between individuals. Here are some tips to strengthen your bond:\n\nRespect their personality:\nSome pets are naturally more independent. Don't force physical contact if they don't seek it. Each animal has their own limits and preferences.\n\nInteractive play:\nSpend 15-20 minutes daily playing with toys they enjoy. Play creates positive bonds and reinforces mutual trust.\n\nPredictable routines:\nPets feel safer with routines. Keep similar schedules for feeding, play, and rest.\n\nPositive reinforcement:\nReward with treats or pets when they approach you voluntarily. Never punish when they seek distance.\n\nBody language:\nLearn to read their signals. Sometimes they show affection in subtle ways: soft purring, slow blinks in cats, relaxed tail in dogs.\n\nPatience:\nBuilding trust takes time, especially if it's an adopted animal or has had negative experiences.\n\nWhen to consult:\nIf you notice a sudden change in behavior (from affectionate to distant), it could indicate discomfort or pain, and a veterinary check would be recommended.`;
    }

    if (q.includes('rasca') || q.includes('rascarse') || q.includes('picor') || q.includes('scratch') || q.includes('itching') || q.includes('itch')) {
      return isSpanish
        ? `Lo más habitual:\n\nParásitos: Revisa bien el pelaje (axilas, orejas, base de cola). Una sola pulga puede causar mucha irritación.\n\nAlergias: Pueden ser ambientales (polen, ácaros, productos de limpieza) o alimentarias. Si el picor va por temporadas, suele ser ambiental. Las alergias a comida son menos frecuentes de lo que parece.\n\nPiel seca: Por baños muy seguidos o champús inadecuados. Usa productos específicos para mascotas.\n\nEstrés: A veces se rasca por ansiedad. Mira si ha habido cambios en casa.\n\nSi se rasca siempre la misma zona: puede tener algo clavado, una herida o infección local.\n\nVe al veterinario si:\n- Se hace heridas o sangra\n- Pierde pelo en zonas concretas\n- Piel roja, con costras o mal olor\n- Cambia su comportamiento o apetito\n\nMientras, evita que se haga daño (collar isabelino si hace falta) y mantén limpio su espacio.`
        : `Most common:\n\nParasites: Check fur thoroughly (armpits, ears, tail base). A single flea can cause major irritation.\n\nAllergies: Can be environmental (pollen, mites, cleaning products) or food-related. If itching is seasonal, usually environmental. Food allergies are less common than it seems.\n\nDry skin: From too frequent baths or wrong shampoos. Use pet-specific products.\n\nStress: Sometimes scratches from anxiety. Check if there've been changes at home.\n\nIf always scratching the same spot: could have something embedded, a wound, or local infection.\n\nSee a vet if:\n- Creates wounds or bleeds\n- Loses hair in specific areas\n- Red skin, scabs, or bad smell\n- Behavior or appetite changes\n\nMeanwhile, prevent self-injury (cone collar if needed) and keep their space clean.`;
    }

    if (q.includes('vomit') && !q.includes('bamb') && !q.includes('planta')) {
      return isSpanish
        ? `Si ha vomitado 1-2 veces pero está activo, come y bebe normal, puede ser por comer rápido o algo que le sentó mal. En gatos, bolas de pelo ocasionales son normales.\n\nPrueba esto:\nAyuno de 6-12 horas (solo agua). Luego dale poca cantidad de pollo hervido con arroz. Si lo tolera, vuelve poco a poco a su comida habitual.\n\nVe al veterinario YA si:\n- Vomita más de 2-3 veces seguidas\n- Hay sangre en el vómito\n- Está decaído, no come, o tiene diarrea también\n- Abdomen hinchado o le duele\n- No retiene ni agua\n- Crees que comió algo tóxico o un objeto extraño\n- Es cachorro o muy mayor\n\nEn gatos: si vomita bolas de pelo muy seguido, dale malta específica para gatos y cepíllalo más.\n\nNo esperes si ves señales de alarma. El vómito persistente deshidrata rápido.`
        : `If they've vomited 1-2 times but are active, eating and drinking normally, it could be from eating fast or something that didn't agree. In cats, occasional hairballs are normal.\n\nTry this:\nFast 6-12 hours (water only). Then give small amounts of boiled chicken with rice. If tolerated, gradually return to normal food.\n\nGo to the vet NOW if:\n- Vomits more than 2-3 times in a row\n- Blood in vomit\n- Lethargic, not eating, or has diarrhea too\n- Swollen abdomen or painful\n- Can't keep down even water\n- You think they ate something toxic or a foreign object\n- Puppy or very old\n\nIn cats: if vomiting hairballs very often, give cat-specific malt and brush more.\n\nDon't wait if you see warning signs. Persistent vomiting dehydrates quickly.`;
    }

    if (q.includes('come') && (q.includes('caca') || q.includes('heces') || q.includes('poop') || q.includes('feces'))) {
      return isSpanish
        ? `La coprofagia (comer heces) es un comportamiento desagradable pero relativamente común, especialmente en perros. Te explico por qué sucede y cómo manejarlo:\n\nEn perros:\nPuede ser instintivo, especialmente en madres que limpian a sus cachorros. También puede indicar deficiencias nutricionales, parásitos intestinales, o simplemente ser un comportamiento aprendido por aburrimiento o ansiedad.\n\nEn gatos:\nEs menos común pero puede ocurrir en gatos con problemas de comportamiento, estrés, o si viven con otros animales y están "limpiando" el entorno.\n\nQué hacer:\n- Recoge las heces inmediatamente para eliminar la oportunidad.\n- Asegúrate de que su alimentación es completa y de calidad.\n- Descarta parásitos con un análisis veterinario.\n- Aumenta el ejercicio y estimulación mental.\n- Nunca castigues, puede empeorar el comportamiento por ansiedad.\n- Consulta con tu veterinario sobre suplementos enzimáticos o productos disuasorios.\n\nSi es persistente, puede requerir evaluación veterinaria para descartar problemas médicos subyacentes.`
        : `Coprophagia (eating feces) is an unpleasant but relatively common behavior, especially in dogs. Here's why it happens and how to manage it:\n\nIn dogs:\nCan be instinctive, especially in mothers cleaning their puppies. Can also indicate nutritional deficiencies, intestinal parasites, or simply be a learned behavior from boredom or anxiety.\n\nIn cats:\nLess common but can occur in cats with behavioral issues, stress, or if living with other animals and "cleaning" the environment.\n\nWhat to do:\n- Pick up feces immediately to eliminate the opportunity.\n- Ensure their diet is complete and high quality.\n- Rule out parasites with a veterinary test.\n- Increase exercise and mental stimulation.\n- Never punish, it can worsen the behavior through anxiety.\n- Consult your vet about enzyme supplements or deterrent products.\n\nIf persistent, may require veterinary evaluation to rule out underlying medical issues.`;
    }

    if (q.includes('ladra') || q.includes('ladr') || q.includes('bark')) {
      return isSpanish
        ? `Los ladridos excesivos pueden deberse a varias razones. Te ayudo a identificar la causa y cómo abordarlo:\n\nCausas comunes:\n- Aburrimiento o falta de ejercicio\n- Ansiedad por separación\n- Territorialidad o protección\n- Miedo o inseguridad\n- Búsqueda de atención\n- Respuesta a estímulos (otros perros, ruidos, personas)\n\nQué hacer:\n1. Asegura suficiente ejercicio diario según su raza y edad.\n2. Proporciona estimulación mental con juguetes interactivos.\n3. Establece rutinas predecibles que le den seguridad.\n4. No refuerces el ladrido con atención (incluso regañar es atención).\n5. Enséñale el comando "silencio" con refuerzo positivo.\n6. Si ladra cuando te vas, practica salidas cortas y aumenta gradualmente.\n\nCuándo buscar ayuda:\nSi el ladrido es compulsivo, está afectando su calidad de vida, o no mejora con estos cambios, considera trabajar con un etólogo o adiestrador canino.\n\nRecuerda que ladrar es comunicación natural. El objetivo no es eliminar completamente el ladrido, sino que sea apropiado y controlable.`
        : `Excessive barking can be due to several reasons. Let me help you identify the cause and how to address it:\n\nCommon causes:\n- Boredom or lack of exercise\n- Separation anxiety\n- Territoriality or protection\n- Fear or insecurity\n- Attention seeking\n- Response to stimuli (other dogs, noises, people)\n\nWhat to do:\n1. Ensure sufficient daily exercise for their breed and age.\n2. Provide mental stimulation with interactive toys.\n3. Establish predictable routines that give security.\n4. Don't reinforce barking with attention (even scolding is attention).\n5. Teach "quiet" command with positive reinforcement.\n6. If barking when you leave, practice short departures and gradually increase.\n\nWhen to seek help:\nIf barking is compulsive, affecting quality of life, or not improving with these changes, consider working with an animal behaviorist or dog trainer.\n\nRemember barking is natural communication. The goal isn't to eliminate barking completely, but make it appropriate and controllable.`;
    }

    return isSpanish
      ? `Me gustaría darte una respuesta más específica, pero necesitaría más detalles sobre tu caso concreto.\n\nTe sugiero reformular tu pregunta con más información. Por ejemplo:\n- ¿Qué comportamiento específico te preocupa?\n- ¿Desde cuándo está pasando?\n- ¿Ha habido cambios en su rutina, alimentación o entorno?\n\nMientras tanto, observa si come y bebe con normalidad, si juega y se mueve como siempre. Cualquier cambio notable en su comportamiento habitual merece atención.\n\nSi algo te preocupa de verdad o ves síntomas claros (vómitos, diarrea, apatía, pérdida de apetito), mejor consultar con tu veterinario directamente.`
      : `I'd like to give you a more specific answer, but I'd need more details about your particular case.\n\nI suggest rephrasing your question with more information. For example:\n- What specific behavior concerns you?\n- Since when has this been happening?\n- Have there been changes in their routine, diet, or environment?\n\nMeanwhile, observe if they're eating and drinking normally, if they're playing and moving as usual. Any notable change in their usual behavior deserves attention.\n\nIf something really concerns you or you see clear symptoms (vomiting, diarrhea, lethargy, loss of appetite), better to consult your veterinarian directly.`;
  };

  const handleSubmit = async () => {
    if (!question.trim()) return;

    setIsGenerating(true);
    setAnswer('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('[PetQuestions] Generating answer with profile:', petProfile);

      let enrichedQuestion = question;
      if (petProfile) {
        const petContext = `[Contexto: ${petProfile.pet_name || 'Mascota'}, ${petProfile.pet_type || ''}, ${petProfile.age_years ? `${petProfile.age_years} años` : ''}, ${petProfile.breed || ''}, ${petProfile.additional_info || ''}] ${question}`;
        console.log('[PetQuestions] Enriched question:', petContext);
        enrichedQuestion = petContext;
      }

      const generatedAnswer = generateContextualAnswer(enrichedQuestion, language);
      setAnswer(generatedAnswer);
    } catch (error) {
      console.error('Error generating answer:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const askAnother = () => {
    setQuestion('');
    setAnswer('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#10b981" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {language === 'es' ? 'Duda sobre mi mascota' : 'Question about my pet'}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.introCard}>
          <MessageCircle size={48} color="#10b981" strokeWidth={1.5} />
          <Text style={styles.introText}>
            {language === 'es'
              ? 'Coméntame cualquier duda que tengas sobre tu mascota y te la resolvemos.'
              : 'Tell me any question you have about your pet and we\'ll help you resolve it.'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>
            {language === 'es' ? 'Tu consulta' : 'Your question'}
          </Text>
          <TextInput
            style={styles.textArea}
            value={question}
            onChangeText={setQuestion}
            placeholder={
              language === 'es'
                ? 'Escribe aquí tu duda sobre tu mascota...'
                : 'Write your question about your pet here...'
            }
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={!isGenerating && !answer}
          />

          {!answer && (
            <TouchableOpacity
              style={[styles.submitButton, !question.trim() && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={isGenerating || !question.trim()}
            >
              {isGenerating ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Send size={20} color="#ffffff" strokeWidth={2} />
                  <Text style={styles.submitButtonText}>
                    {language === 'es' ? 'Enviar' : 'Send'}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </View>

        {answer && (
          <View style={styles.answerCard}>
            <Text style={styles.answerTitle}>
              {language === 'es' ? 'Respuesta' : 'Answer'}
            </Text>
            <Text style={styles.answerText}>{answer}</Text>

            <TouchableOpacity style={styles.askAnotherButton} onPress={askAnother}>
              <Text style={styles.askAnotherButtonText}>
                {language === 'es' ? 'Hacer otra consulta' : 'Ask another question'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  introCard: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  introText: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 24,
  },
  card: {
    margin: 16,
    marginTop: 0,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  textArea: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#111827',
    minHeight: 150,
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  answerCard: {
    margin: 16,
    marginTop: 0,
    backgroundColor: '#ecfdf5',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  answerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#059669',
    marginBottom: 16,
  },
  answerText: {
    fontSize: 15,
    color: '#047857',
    lineHeight: 24,
    marginBottom: 20,
  },
  askAnotherButton: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  askAnotherButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
