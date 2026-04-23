import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

export default function TermsOfServiceScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#111827" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Términos de Servicio</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propiedad</Text>
          <Text style={styles.paragraph}>
            Esta aplicación es propiedad y está operada por <Text style={styles.bold}>Grupo Midamentum SL</Text>, con sede en Madrid, España.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aceptación de los Términos</Text>
          <Text style={styles.paragraph}>
            Al acceder o utilizar la aplicación <Text style={styles.bold}>PetFood Scanner</Text>, aceptas estos Términos de Servicio y nuestra Política de Privacidad. Si no estás de acuerdo, no debes utilizar la aplicación.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descripción del Servicio</Text>
          <Text style={styles.paragraph}>
            PetFood Scanner permite escanear productos alimenticios para mascotas, analizar su composición y ofrecer recomendaciones orientativas sobre su calidad y adecuación.
          </Text>
          <Text style={styles.paragraph}>
            La aplicación también puede ofrecer funcionalidades premium, incluyendo recomendaciones personalizadas y herramientas avanzadas.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cuenta de Usuario</Text>
          <Text style={styles.paragraph}>
            Para utilizar ciertas funciones, es necesario crear una cuenta. Eres responsable de:
          </Text>
          <Text style={styles.bulletPoint}>• Mantener la confidencialidad de tus credenciales</Text>
          <Text style={styles.bulletPoint}>• Todas las actividades realizadas desde tu cuenta</Text>
          <Text style={styles.bulletPoint}>• Notificarnos de cualquier uso no autorizado</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Responsabilidades del Usuario</Text>
          <Text style={styles.paragraph}>
            Te comprometes a:
          </Text>
          <Text style={styles.bulletPoint}>• Proporcionar información veraz y actualizada</Text>
          <Text style={styles.bulletPoint}>• No utilizar la aplicación con fines ilegales o fraudulentos</Text>
          <Text style={styles.bulletPoint}>• No intentar acceder sin autorización a sistemas o datos</Text>
          <Text style={styles.bulletPoint}>• No interferir en el funcionamiento de la aplicación</Text>
          <Text style={styles.bulletPoint}>• Cumplir con la legislación aplicable</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suscripciones Premium</Text>
          <Text style={styles.paragraph}>
            Algunas funciones requieren suscripción de pago:
          </Text>
          <Text style={styles.bulletPoint}>• Las suscripciones se renuevan automáticamente salvo cancelación</Text>
          <Text style={styles.bulletPoint}>• La gestión y cancelación se realiza a través de Google Play</Text>
          <Text style={styles.bulletPoint}>• Los pagos y reembolsos están sujetos a las políticas de Google Play</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Publicidad</Text>
          <Text style={styles.paragraph}>
            La versión gratuita puede incluir anuncios. La versión premium puede eliminar dicha publicidad.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propiedad Intelectual</Text>
          <Text style={styles.paragraph}>
            Todos los derechos de propiedad intelectual relacionados con la aplicación, incluyendo código, diseño, marca y contenido, pertenecen a Grupo Midamentum SL o sus licenciantes.
          </Text>
          <Text style={styles.paragraph}>
            No está permitido copiar, distribuir o modificar el contenido sin autorización.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uso de la Información</Text>
          <Text style={styles.paragraph}>
            La información proporcionada por la aplicación tiene carácter informativo y orientativo. No constituye asesoramiento profesional veterinario.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descargo de Responsabilidad</Text>
          <Text style={styles.paragraph}>
            PetFood Scanner no garantiza la exactitud absoluta de los análisis o recomendaciones. El uso de la información es bajo tu propia responsabilidad.
          </Text>
          <Text style={styles.paragraph}>
            Se recomienda consultar con un veterinario cualificado antes de tomar decisiones relacionadas con la salud de tu mascota.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Limitación de Responsabilidad</Text>
          <Text style={styles.paragraph}>
            En la medida permitida por la ley, Grupo Midamentum SL no será responsable de daños indirectos, incidentales o consecuentes derivados del uso de la aplicación.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Protección de Datos</Text>
          <Text style={styles.paragraph}>
            El tratamiento de datos personales se rige por nuestra Política de Privacidad.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suspensión y Terminación</Text>
          <Text style={styles.paragraph}>
            Nos reservamos el derecho de suspender o cancelar cuentas que incumplan estos términos o hagan un uso indebido del servicio.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modificaciones</Text>
          <Text style={styles.paragraph}>
            Podemos actualizar estos términos en cualquier momento. El uso continuado de la aplicación implica la aceptación de los cambios.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ley Aplicable</Text>
          <Text style={styles.paragraph}>
            Estos términos se rigen por la legislación española y europea aplicable. Cualquier disputa se someterá a los tribunales competentes de España.
          </Text>
        </View>

        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={styles.sectionTitle}>Contacto</Text>
          <Text style={styles.paragraph}>
            Para cualquier consulta:
          </Text>
          <Text style={styles.bulletPoint}>• Email: daniguardo1l@gmail.com</Text>
          <Text style={styles.bulletPoint}>• Empresa: Grupo Midamentum SL</Text>
          <Text style={styles.bulletPoint}>• Ubicación: Madrid, España</Text>
        </View>
      </ScrollView>
    </View>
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
    paddingTop: 60,
    paddingHorizontal: 24,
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
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 6,
    paddingLeft: 8,
  },
  bold: {
    fontWeight: '700',
    color: '#111827',
  },
});
