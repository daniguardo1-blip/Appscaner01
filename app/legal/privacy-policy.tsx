import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

export default function PrivacyPolicyScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#111827" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Política de Privacidad</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propiedad</Text>
          <Text style={styles.paragraph}>
            Esta aplicación es propiedad y está operada por Grupo Midamentum SL, con sede en Madrid, España.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Introducción</Text>
          <Text style={styles.paragraph}>
            Esta Política de Privacidad explica cómo recopilamos, usamos y protegemos tu información personal cuando utilizas la aplicación PetFood Scanner.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información que Recopilamos</Text>
          <Text style={styles.paragraph}>
            Recopilamos los siguientes tipos de información:
          </Text>
          <Text style={styles.bulletPoint}>• Dirección de correo electrónico e información de cuenta</Text>
          <Text style={styles.bulletPoint}>• Información de mascotas proporcionada voluntariamente</Text>
          <Text style={styles.bulletPoint}>• Historial de escaneos e interacciones con productos</Text>
          <Text style={styles.bulletPoint}>• Información del dispositivo y datos de uso de la aplicación</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uso de la Cámara</Text>
          <Text style={styles.paragraph}>
            Nuestra aplicación puede solicitar acceso a la cámara del dispositivo para permitir el escaneo de productos alimenticios para mascotas.
          </Text>
          <Text style={styles.bulletPoint}>• La cámara se utiliza únicamente para escanear productos</Text>
          <Text style={styles.bulletPoint}>• No almacenamos imágenes ni vídeos capturados</Text>
          <Text style={styles.bulletPoint}>• No compartimos contenido visual con terceros</Text>
          <Text style={styles.bulletPoint}>• El acceso a la cámara solo se activa cuando el usuario lo solicita explícitamente</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cómo Usamos Tus Datos</Text>
          <Text style={styles.paragraph}>
            Usamos tus datos para los siguientes propósitos:
          </Text>
          <Text style={styles.bulletPoint}>• Proporcionar y mejorar nuestros servicios</Text>
          <Text style={styles.bulletPoint}>• Generar recomendaciones personalizadas de cuidado de mascotas</Text>
          <Text style={styles.bulletPoint}>• Comunicarnos contigo sobre tu cuenta</Text>
          <Text style={styles.bulletPoint}>• Enviar actualizaciones, noticias y contenido promocional (con tu consentimiento)</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Comunicaciones por Email</Text>
          <Text style={styles.paragraph}>
            Con tu consentimiento, podemos usar tu correo electrónico para:
          </Text>
          <Text style={styles.bulletPoint}>• Enviar actualizaciones de productos, noticias y ofertas promocionales</Text>
          <Text style={styles.bulletPoint}>• Compartir información con socios de confianza para comunicaciones comerciales</Text>
          <Text style={styles.paragraph}>
            Puedes darte de baja en cualquier momento desde la aplicación o contactándonos.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Almacenamiento y Retención de Datos</Text>
          <Text style={styles.paragraph}>
            Tus datos se almacenan de forma segura en servidores protegidos. Conservamos tu información mientras tu cuenta esté activa o según sea necesario para proporcionar el servicio. Puedes solicitar su eliminación en cualquier momento.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seguridad de los Datos</Text>
          <Text style={styles.paragraph}>
            Implementamos medidas de seguridad estándar de la industria, incluyendo cifrado, conexiones seguras (HTTPS) y controles de acceso restringidos.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tus Derechos (RGPD)</Text>
          <Text style={styles.paragraph}>
            De acuerdo con el Reglamento General de Protección de Datos (RGPD), tienes derecho a:
          </Text>
          <Text style={styles.bulletPoint}>• Acceder a tus datos personales</Text>
          <Text style={styles.bulletPoint}>• Rectificar datos inexactos</Text>
          <Text style={styles.bulletPoint}>• Solicitar la eliminación de tus datos</Text>
          <Text style={styles.bulletPoint}>• Solicitar la portabilidad de tus datos</Text>
          <Text style={styles.bulletPoint}>• Retirar tu consentimiento en cualquier momento</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cookies y Seguimiento</Text>
          <Text style={styles.paragraph}>
            Usamos cookies técnicas necesarias para el funcionamiento de la aplicación. No utilizamos cookies de seguimiento sin tu consentimiento.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Servicios de Terceros</Text>
          <Text style={styles.paragraph}>
            Utilizamos servicios de terceros como:
          </Text>
          <Text style={styles.bulletPoint}>• Supabase (base de datos y autenticación)</Text>
          <Text style={styles.bulletPoint}>• Servicios de análisis y APIs externas</Text>
          <Text style={styles.paragraph}>
            Estos proveedores pueden procesar datos conforme a sus propias políticas de privacidad.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacidad de Menores</Text>
          <Text style={styles.paragraph}>
            Este servicio no está dirigido a menores de 13 años. No recopilamos intencionadamente datos de menores.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cambios en Esta Política</Text>
          <Text style={styles.paragraph}>
            Podemos actualizar esta política ocasionalmente. Notificaremos cambios relevantes dentro de la app o por correo electrónico.
          </Text>
        </View>

        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={styles.sectionTitle}>Contacto</Text>
          <Text style={styles.paragraph}>
            Si tienes dudas o deseas ejercer tus derechos, puedes contactarnos en:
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
});
