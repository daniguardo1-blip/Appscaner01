import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Mail } from 'lucide-react-native';

export default function DeleteAccountScreen() {
  const router = useRouter();

  const handleEmailPress = () => {
    const email = 'daniguardo1l@gmail.com';
    const subject = 'Solicitud de eliminación de cuenta';
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    Linking.openURL(mailtoUrl);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#111827" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Eliminar cuenta</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.warningCard}>
          <Text style={styles.warningTitle}>Importante</Text>
          <Text style={styles.warningText}>
            Esta acción eliminará tu cuenta y todos los datos asociados de forma permanente e irreversible.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cómo eliminar tu cuenta</Text>
          <Text style={styles.paragraph}>
            Para proceder con la eliminación de tu cuenta, por favor contacta con nuestro equipo de soporte enviando un correo electrónico.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datos de contacto</Text>

          <TouchableOpacity style={styles.contactButton} onPress={handleEmailPress}>
            <View style={styles.contactButtonContent}>
              <Mail size={20} color="#10b981" strokeWidth={2} />
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>daniguardo1l@gmail.com</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Asunto</Text>
            <Text style={styles.infoValue}>Solicitud de eliminación de cuenta</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información a incluir en tu solicitud</Text>
          <Text style={styles.bulletPoint}>
            • Email asociado a tu cuenta
          </Text>
          <Text style={styles.bulletPoint}>
            • Motivo de la eliminación (opcional)
          </Text>
          <Text style={styles.bulletPoint}>
            • Confirmación de que entiendes que esta acción es irreversible
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Qué se eliminará</Text>
          <Text style={styles.paragraph}>
            Al eliminar tu cuenta, se borrarán permanentemente:
          </Text>
          <Text style={styles.bulletPoint}>• Tu perfil de usuario</Text>
          <Text style={styles.bulletPoint}>• El perfil de tu mascota</Text>
          <Text style={styles.bulletPoint}>• Historial de escaneos</Text>
          <Text style={styles.bulletPoint}>• Preferencias y configuración</Text>
          <Text style={styles.bulletPoint}>• Cualquier otro dato asociado a tu cuenta</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tiempo de procesamiento</Text>
          <Text style={styles.paragraph}>
            Procesaremos tu solicitud de eliminación de cuenta en un plazo máximo de 30 días desde la recepción del correo electrónico.
          </Text>
        </View>

        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={styles.sectionTitle}>Empresa responsable</Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Grupo Midamentum SL</Text>
          </Text>
          <Text style={styles.paragraph}>
            Madrid, España
          </Text>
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
  warningCard: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    marginBottom: 24,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#dc2626',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#991b1b',
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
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
  contactButton: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#10b981',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  contactButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    color: '#047857',
    fontWeight: '600',
  },
  infoItem: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
});
