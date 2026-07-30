import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Encabezado principal */}
        <View style={styles.hero}>
          <View style={styles.decorativeCircleOne} />
          <View style={styles.decorativeCircleTwo} />

          <View style={styles.topBar}>
            <View style={styles.logo}>
              <Ionicons name="restaurant" size={25} color="#FFF8ED" />
            </View>

            <View style={styles.languageBadge}>
              <Ionicons name="language-outline" size={16} color="#FFF8ED" />
              <Text style={styles.languageBadgeText}>ES / EN</Text>
            </View>
          </View>

          <View style={styles.brandArea}>
            <Text style={styles.brandSmall}>SABORES DE NICARAGUA</Text>

            <Text style={styles.appName}>
              Sabor<Text style={styles.appNameAccent}>Nica</Text>
            </Text>

            <View style={styles.titleDivider} />

            <Text style={styles.heroTitle}>
              Descubre Nicaragua{'\n'}a través de sus sabores
            </Text>

            <Text style={styles.heroTitleEnglish}>
              Discover Nicaragua through its flavors
            </Text>

            <Text style={styles.heroDescription}>
              Conoce nuestros platos tradicionales, ingredientes e historias
              en una experiencia gastronómica bilingüe.
            </Text>

            <Text style={styles.heroDescriptionEnglish}>
              Explore traditional dishes, ingredients and stories through a
              bilingual culinary experience.
            </Text>
          </View>
        </View>

        {/* Contenido inferior */}
        <View style={styles.content}>
          <Text style={styles.sectionLabel}>UNA EXPERIENCIA CULTURAL</Text>

          <Text style={styles.sectionTitle}>
            Mucho más que comida
          </Text>

          <Text style={styles.sectionDescription}>
            Cada plato guarda una historia, una tradición y una parte de
            nuestra identidad.
          </Text>

          {/* Funciones futuras */}
          <View style={styles.featuresRow}>
            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="fast-food-outline" size={25} color="#A44725" />
              </View>

              <Text style={styles.featureTitle}>Platos</Text>
              <Text style={styles.featureText}>Traditional dishes</Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="book-outline" size={25} color="#A44725" />
              </View>

              <Text style={styles.featureTitle}>Historias</Text>
              <Text style={styles.featureText}>Culture and stories</Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="heart-outline" size={25} color="#A44725" />
              </View>

              <Text style={styles.featureTitle}>Favoritos</Text>
              <Text style={styles.featureText}>Save your favorites</Text>
            </View>
          </View>

          {/* Botón principal */}
          <Pressable
            style={({ pressed }) => [
              styles.mainButton,
              pressed && styles.mainButtonPressed,
            ]}
          >
            <View>
              <Text style={styles.mainButtonText}>Explorar sabores</Text>
              <Text style={styles.mainButtonTextEnglish}>
                Explore flavors
              </Text>
            </View>

            <View style={styles.buttonArrow}>
              <Ionicons name="arrow-forward" size={21} color="#A44725" />
            </View>
          </Pressable>

          {/* Texto de apoyo */}
          <View style={styles.supportCard}>
            <Ionicons name="location-outline" size={20} color="#2F5D50" />

            <View style={styles.supportTextContainer}>
              <Text style={styles.supportText}>
                Un recorrido por la gastronomía nicaragüense
              </Text>

              <Text style={styles.supportTextEnglish}>
                A journey through Nicaraguan cuisine
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerLine} />

            <Text style={styles.footerText}>
              Español · English
            </Text>

            <Text style={styles.studentText}>
              Desarrollado por: David Sandoval M
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#7F321F',
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#F8EFE2',
  },

  hero: {
    minHeight: 430,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 48,
    backgroundColor: '#8F3822',
    borderBottomLeftRadius: 38,
    borderBottomRightRadius: 38,
    overflow: 'hidden',
  },

  decorativeCircleOne: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    top: -90,
    right: -75,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },

  decorativeCircleTwo: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    bottom: -55,
    left: -45,
    backgroundColor: 'rgba(240, 183, 81, 0.10)',
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#C56A35',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },

  languageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },

  languageBadgeText: {
    color: '#FFF8ED',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  brandArea: {
    marginTop: 36,
  },

  brandSmall: {
    marginBottom: 7,
    color: '#F3C67D',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.3,
  },

  appName: {
    color: '#FFF8ED',
    fontSize: 47,
    fontWeight: '900',
    letterSpacing: -1.5,
  },

  appNameAccent: {
    color: '#F3C67D',
  },

  titleDivider: {
    width: 48,
    height: 4,
    marginTop: 12,
    marginBottom: 22,
    borderRadius: 4,
    backgroundColor: '#F3C67D',
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '800',
  },

  heroTitleEnglish: {
    marginTop: 6,
    color: '#F4D8C8',
    fontSize: 15,
    lineHeight: 21,
    fontStyle: 'italic',
  },

  heroDescription: {
    marginTop: 20,
    color: '#FFF1E7',
    fontSize: 15,
    lineHeight: 22,
  },

  heroDescriptionEnglish: {
    marginTop: 7,
    color: '#EABFA9',
    fontSize: 13,
    lineHeight: 19,
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 35,
  },

  sectionLabel: {
    color: '#A44725',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.7,
    textAlign: 'center',
  },

  sectionTitle: {
    marginTop: 8,
    color: '#2C2926',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },

  sectionDescription: {
    marginTop: 8,
    paddingHorizontal: 12,
    color: '#70665F',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  featuresRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 25,
  },

  featureCard: {
    flex: 1,
    minHeight: 135,
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EADCCB',
    elevation: 2,
    shadowColor: '#442A20',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },

  featureIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#FBE8D6',
  },

  featureTitle: {
    marginTop: 10,
    color: '#342E2A',
    fontSize: 14,
    fontWeight: '800',
  },

  featureText: {
    marginTop: 3,
    color: '#8C8179',
    fontSize: 9,
    lineHeight: 13,
    textAlign: 'center',
  },

  mainButton: {
    minHeight: 68,
    marginTop: 24,
    paddingLeft: 22,
    paddingRight: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#2F5D50',
    elevation: 4,
    shadowColor: '#1C3A32',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },

  mainButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  mainButtonTextEnglish: {
    marginTop: 2,
    color: '#CDE0D9',
    fontSize: 11,
  },

  buttonArrow: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: '#FFF3E4',
  },

  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#EFE3D4',
  },

  supportTextContainer: {
    flex: 1,
  },

  supportText: {
    color: '#3D3834',
    fontSize: 13,
    fontWeight: '700',
  },

  supportTextEnglish: {
    marginTop: 3,
    color: '#81756D',
    fontSize: 11,
  },

  footer: {
    alignItems: 'center',
    marginTop: 28,
  },

  footerLine: {
    width: 40,
    height: 3,
    marginBottom: 12,
    borderRadius: 3,
    backgroundColor: '#D5B895',
  },

  footerText: {
    color: '#736860',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },

  studentText: {
    marginTop: 8,
    color: '#92877F',
    fontSize: 11,
    textAlign: 'center',
  },
});