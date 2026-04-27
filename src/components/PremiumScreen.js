import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

export default function PremiumModal({
  visible,
  onClose,
  onSelectPlan,
}) {

  function Feature({ icon, text,color }) {
    return (
      <View style={styles.featureRow}>
        <View style={styles.iconCircle}>
          <Icon name={icon} size={18} color={color || "#7C3AED"} />
        </View>
        <Text style={styles.featureText}>{text}</Text>
      </View>
    );
  }

  function PlanCard({
    title,
    subtitle,
    price,
    oldPrice,
    small,
    badge,
    save,
    highlight,
    onPress,
  }) {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={[
          styles.planCard,
          highlight && styles.highlightPlan,
        ]}
        onPress={onPress}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          {save && (
            <View style={styles.saveBadge}>
              <Text style={styles.saveText}>{save}</Text>
            </View>
          )}

          {badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          )}
        </View>
        <View style={{ flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 5 }}>
            <Text style={styles.planTitle}>{title}</Text>
            <Text style={styles.planPrice}>{price}</Text>
          </View>
          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 5 }}>
            <Text style={styles.planSub}>{subtitle}</Text>
            {oldPrice && (
              <Text style={styles.oldPrice}>{oldPrice}</Text>
            )}
            {small && <Text style={styles.small}>{small}</Text>}
          </View>






        </View>
      </TouchableOpacity>
    );
  }

 return (
  <Modal visible={visible} transparent animationType="fade">
    <View style={styles.overlay}>
      <LinearGradient
        colors={['#A855F7', '#EC4899', '#FACC15']}
          start={{ x: 0, y: 0 }}
  end={{ x: 1.5, y: 0.3 }}
        style={styles.card}
      >

        {/* ❌ Close Button (Fixed) */}
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Icon name="close" size={18} color="#000" />
        </TouchableOpacity>

        {/* 🔥 FULL SCROLL AREA */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >

          {/* ⭐ Stars */}
          <View style={styles.starRow}>
            <Icon name="star" size={30} color="#FFD700" />
            <Icon name="star" size={30} color="#FFD700" />
            <Icon name="star" size={30} color="#FFD700" />
            <Icon name="star" size={30} color="#FFD700" />
          </View>

          {/* 👑 Crown */}
          <View style={styles.crownCircle}>
         <Image source={require('../../assets/Container.png')} style={{ width: 40, height: 40 }} />
          </View>

          <Text style={styles.title}>Premium freischalten!</Text>
          <Text style={styles.subtitle}>
            Unbegrenzter Mal-Spaß für Leo
          </Text>

          {/* Features */}
          <View style={styles.featureCard}>
            <Feature icon="color-palette" color='#9333EA' text="Alle 50+ Kategorien freischalten" />
            <Feature icon="ellipse-outline" color='#DB2777' text="Jede Woche neue Ausmalbilder" />
            <Feature icon="infinite" color='#2563EB'text="Unbegrenzt malen & speichern" />
            <Feature icon="ban" color='#DC2626'text="Keine Werbung mehr" />

            <View style={styles.divider} />
           <View style={styles.loveRow}>
  <Icon name="heart" size={18} color="#FCA5A5" />
  <Text style={styles.loveText}>
    Leo wird es lieben!
  </Text>
  <Icon name="heart" size={18} color="#FCA5A5" />
</View>
          </View>

          {/* Plans */}
          <PlanCard
            title="Jahres-Abo"
            subtitle="Nur 3,99€ pro Monat"
            price="47,99€"
            oldPrice="95,88€"
            badge="BELIEBT"
            save="50% sparen"
            highlight
            onPress={() => onSelectPlan?.('yearly')}
          />

          <PlanCard
            title="Monats-Abo"
            subtitle="Monatlich kündbar"
            price="7,99€"
            small="pro Monat"
            onPress={() => onSelectPlan?.('monthly')}
          />

          <PlanCard
            title="Wochen-Abo"
            subtitle="7 Tage testen"
            price="2,99€"
            small="pro Woche"
            onPress={() => onSelectPlan?.('weekly')}
          />

          {/* CTA */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onSelectPlan?.('yearly')}
            style={{ width: '100%', height: 50, marginTop: 10 }}
          >
            <LinearGradient
              colors={['#4ADE80', '#10B981']}
                start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Icon name="rocket" size={18} color="#fff" />
              <Text style={styles.ctaText}>
                Jetzt Premium starten!
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Jederzeit kündbar · Sichere Zahlung · 7 Tage Geld-zurück-Garantie
          </Text>

        </ScrollView>
      </LinearGradient>
    </View>
  </Modal>
);
}
const styles = StyleSheet.create({
  scrollContainer: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 60,
},
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 16,
  },

  card: {
    height: '92%',
    borderRadius: 30,
    paddingTop: 20,
    overflow: 'hidden',
  },

  starRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },

  closeBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    elevation: 4,
    zIndex:999
  },

  crownCircle: {
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 60,
    marginVertical: 10,
  },

  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
  },

  subtitle: {
    textAlign: 'center',
    color: '#fff',
    marginBottom: 20,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },

  featureCard: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  iconCircle: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
    marginRight: 10,
  },

  featureText: {
    color: '#fff',
    flex: 1,
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginVertical: 10,
  },

loveRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 10,
},

loveText: {
  color: '#fff',
  fontWeight: '600',
  marginHorizontal: 6,
  fontSize: 14,
},

  planCard: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    marginBottom: 15,
  },

  highlightPlan: {
    borderWidth: 3,
    borderColor: '#FFD700',
  },

  saveBadge: {
    // position: 'absolute',
    // top: -12,
    // left: 15,
    backgroundColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  saveText: {
    color: '#fff',
    fontSize: 12,
  },

  badge: {
    // position: 'absolute',
    // top: -12,
    // right: 15,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    color: '#fff',
    fontSize: 12,
  },

  planTitle: {
    fontWeight: '700',
    fontSize: 16,
  },

  planSub: {
    color: '#6B7280',
    marginBottom: 6,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  planPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#7C3AED',
  },

  oldPrice: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },

  small: {
    color: '#6B7280',
  },

  cta: {
    marginTop: 10,
    // padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    height: '100%',
  },

  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 8,
  },

  footer: {
    textAlign: 'center',
    marginTop: 25,
    fontSize: 12,
    color: '#fff',
  },
});