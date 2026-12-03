import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../context/Authcontext";
import { playSound } from "../utils/soundManager";

const policies = {
  privacy: {
    title: "Privacy Policy",
    content: `Last Updated: December 3, 2026

Welcome to Bid It Win It!

Your privacy is important to us. This Privacy Policy explains how Bid It Win It collects, uses, stores, and protects information when you use our mobile application.

By creating an account or using Bid It Win It, you acknowledge this Privacy Policy.

1. INFORMATION WE COLLECT

When you create and use an account, we may collect the following information:

• Account Information: Your name, email address, and user ID.
• Profile Information: Your profile picture, if you choose to upload one.
• Game Information: Your virtual coin balance, bids, auction activity, game results, room participation, and other gameplay-related information.
• Room Information: Information about multiplayer rooms, including player details and room activity.

We collect this information to operate the game and provide its features.

2. HOW WE USE YOUR INFORMATION

We use collected information to:

• Create and manage your account.
• Authenticate your login using email and password.
• Display your profile and player information.
• Manage virtual coins and auction activities.
• Create and maintain multiplayer game rooms.
• Process bids and determine auction results.
• Maintain game functionality, security, and fair gameplay.
• Troubleshoot technical issues and improve the application.

3. THIRD-PARTY SERVICES

Bid It Win It uses third-party services to provide its functionality:

• Firebase Authentication: Used to manage user accounts and email/password authentication.
• Firebase Firestore: Used to store user profile information and other account-related data.
• Firebase Realtime Database: Used to manage multiplayer rooms, live gameplay, player activity, and auction information.
• Cloudinary: Used to host and manage profile pictures uploaded by users.

These services may process information according to their own privacy policies and terms.

Firebase Privacy Policy:
https://firebase.google.com/support/privacy

Cloudinary Privacy Policy:
https://cloudinary.com/privacy

4. VIRTUAL COINS AND GAMEPLAY

Bid It Win It uses virtual coins for in-game auction activities.

• Coins are virtual game points only.
• Coins have no real-world monetary value.
• Coins cannot be exchanged for real money.
• The application does not currently support real-money deposits or withdrawals.
• Virtual coins are intended exclusively for gameplay.

Your coin balance and auction activity may be stored to maintain game functionality.

5. NOTIFICATIONS AND ADVERTISING

Currently, Bid It Win It does not use advertising services or third-party analytics services.

The application does not currently send push notifications. Notification functionality may be introduced in future updates. If this happens, this Privacy Policy may be updated to explain the relevant data practices.

6. DATA STORAGE AND SECURITY

We use Firebase and Cloudinary services to store and process information required for the application's functionality.

We take reasonable steps to protect user information. However, no online service or electronic storage system can guarantee complete security.

Users should keep their account credentials confidential and avoid sharing their passwords with others.

7. DATA SHARING

We do not sell or rent users' personal information.

Information may be processed by the third-party service providers mentioned in this policy when necessary to operate the application.

We may also disclose information if required by applicable law or to protect the security and integrity of the application.

8. DATA RETENTION AND ACCOUNT DELETION

We retain user information for as long as reasonably necessary to provide the application's services and maintain game records.

Currently, Bid It Win It does not provide an in-app account deletion feature.

If you want to request account deletion or have questions about your personal information, please contact us using the contact details provided below.

9. CHILDREN'S PRIVACY

Bid It Win It is not intentionally designed to collect personal information from children without appropriate authorization.

If you believe that a child has provided personal information without appropriate permission, please contact us so we can review the matter.

10. CHANGES TO THIS PRIVACY POLICY

We may update this Privacy Policy from time to time to reflect changes in the application, its features, or applicable requirements.

Any updated version will be made available within the application or through an appropriate public location.

11. CONTACT US

If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us:

App Name: Bid It Win It
Developer: Zeeshan Junaid
Email: zeeshanjunaid.dev@gmail.com

By continuing to use Bid It Win It, you acknowledge that you have read this Privacy Policy.`,
  },

  terms: {
    title: "Terms & Conditions",
    content: `Last Updated: December 3, 2026

Welcome to Bid It Win It!

These Terms & Conditions govern your use of the Bid It Win It mobile application. By creating an account or using the application, you agree to follow these terms.

1. ABOUT THE GAME

Bid It Win It is a multiplayer auction-based gaming application where players participate in virtual auctions, place bids, compete with other players, and earn or spend virtual game coins.

The application is intended for entertainment purposes only.

2. USER ACCOUNTS

• Users must provide accurate information when creating an account.
• Each user is responsible for maintaining the security of their login credentials.
• Users must not impersonate other players or create accounts for fraudulent purposes.
• You are responsible for all activities performed through your account.
• We reserve the right to restrict accounts involved in misuse or violations of these terms.

3. GAMEPLAY AND BIDDING RULES

• Players must participate fairly and follow the application's gameplay rules.
• Bids must be placed using the available in-game bidding options.
• Players must not manipulate auctions, interfere with other players, or exploit game mechanics.
• Any attempt to manipulate auction results or gain an unfair advantage is prohibited.
• Game results and auction outcomes are determined by the application's implemented game logic.

4. VIRTUAL COINS

Bid It Win It uses virtual coins for in-game activities.

• Virtual coins have no real-world monetary value.
• Coins cannot be exchanged, transferred, or redeemed for real money through the application.
• The application does not currently support real-money deposits or withdrawals.
• Coins are intended exclusively for gameplay.
• Virtual coin balances may change as a result of auction activities and game outcomes.
• We reserve the right to correct coin balances affected by technical errors, bugs, or unauthorized activity.

5. PROHIBITED ACTIVITIES

Users must not:

• Exploit bugs, glitches, or technical vulnerabilities.
• Use unauthorized tools, scripts, or modifications to manipulate gameplay.
• Cheat or attempt to manipulate auction results.
• Interfere with other players or multiplayer rooms.
• Attempt unauthorized access to another user's account or application systems.
• Abuse or misuse any feature of the application.

Violations may result in temporary restrictions or permanent account suspension.

6. FAIR PLAY AND PLAYER CONDUCT

All players are expected to behave respectfully and participate fairly.

Any activity that negatively affects the experience of other players or the integrity of the game may result in appropriate action.

7. SERVICE AVAILABILITY

We aim to keep Bid It Win It available and functioning properly. However:

• The application may occasionally experience downtime, maintenance, or technical issues.
• Multiplayer gameplay may be affected by internet connectivity or server interruptions.
• We do not guarantee uninterrupted or error-free service.
• Some features may be changed, suspended, or discontinued as the application evolves.

8. LIMITATION OF LIABILITY

Bid It Win It is provided for entertainment purposes. To the extent permitted by applicable law, we are not responsible for losses resulting from temporary service interruptions, network problems, device issues, or unauthorized use of an account.

Nothing in these terms excludes liability where it cannot legally be excluded.

9. ACCOUNT RESTRICTIONS AND TERMINATION

We reserve the right to restrict, suspend, or terminate access to an account if a user violates these Terms & Conditions or engages in activities that threaten the security, fairness, or proper functioning of the application.

10. UPDATES TO THE TERMS

We may update these Terms & Conditions as the application develops or its features change.

Updated terms will be made available within the application or through an appropriate public location. Continued use of the application after an update means you accept the revised terms, to the extent permitted by applicable law.

11. CONTACT INFORMATION

For questions or concerns regarding these Terms & Conditions, please contact:

App Name: Bid It Win It
Developer: Zeeshan Junaid
Email: zeeshanjunaid.dev@gmail.com

By using Bid It Win It, you confirm that you have read and agree to these Terms & Conditions.`,
  },
};

export default function Settings() {
  const [activeModal, setActiveModal] = useState(null);
  const { user } = useAuth();

  const openModal = (type) => {
    playSound("buttonclick");
    setActiveModal(type);
  };

  const closeModal = () => setActiveModal(null);

  const selectedPolicy = activeModal ? policies[activeModal] : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Style Header */}
        <LinearGradient
          colors={["#1D2942", "#111827"]}
          style={styles.profileHeader}
        >
          <View style={styles.topRow}>
            <View style={styles.avatar}>
              {user?.profilePic ? (
                <Image
                  source={{ uri: user.profilePic }}
                  style={styles.avatarImage}
                />
              ) : (
                <Ionicons name="person" size={32} color="#FBBF24" />
              )}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {user?.displayName || user?.name || "Player"}
              </Text>
              <Text style={styles.email}>{user?.email || "Your account"}</Text>
            </View>

            <Ionicons name="settings-outline" size={25} color="#FBBF24" />
          </View>

          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>
            Manage your account information and legal preferences.
          </Text>
        </LinearGradient>

        {/* Legal Options */}
        <Text style={styles.sectionTitle}>LEGAL & INFORMATION</Text>

        <TouchableOpacity
          style={styles.option}
          activeOpacity={0.8}
          onPress={() => openModal("privacy")}
        >
          <View style={styles.optionIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color="#FBBF24"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Privacy Policy</Text>
            <Text style={styles.optionSubtitle}>
              How we collect and use your information
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#8B95A7" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          activeOpacity={0.8}
          onPress={() => openModal("terms")}
        >
          <View style={styles.optionIcon}>
            <Ionicons name="document-text-outline" size={23} color="#FBBF24" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Terms & Conditions</Text>
            <Text style={styles.optionSubtitle}>
              Rules and conditions of using the game
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#8B95A7" />
        </TouchableOpacity>

        <Text style={styles.version}>Bid It Win It • Version 2.0.0</Text>
      </ScrollView>

      {/* Privacy / Terms Modal */}
      <Modal
        visible={!!activeModal}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeadingLeft}>
                <View style={styles.modalIcon}>
                  <Ionicons
                    name={
                      activeModal === "privacy"
                        ? "shield-checkmark-outline"
                        : "document-text-outline"
                    }
                    size={23}
                    color="#FBBF24"
                  />
                </View>

                <Text style={styles.modalTitle}>{selectedPolicy?.title}</Text>
              </View>

              <TouchableOpacity onPress={closeModal} activeOpacity={0.7}>
                <Ionicons name="close-circle" size={29} color="#FBBF24" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider} />

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.policyContent}
            >
              <Text style={styles.policyText}>{selectedPolicy?.content}</Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              activeOpacity={0.8}
              onPress={closeModal}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  profileHeader: {
    padding: 22,
    paddingTop: 25,
    borderRadius: 20,
    margin: 18,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#29354A",
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#303A4D",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 30,
  },

  name: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  email: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 4,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 25,
  },

  headerSubtitle: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },

  sectionTitle: {
    color: "#FBBF24",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.2,
    marginHorizontal: 20,
    marginBottom: 13,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#151E30",
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#273247",
  },

  optionIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#263044",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  optionTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  optionSubtitle: {
    color: "#8B95A7",
    fontSize: 11,
    marginTop: 5,
  },

  version: {
    color: "#667085",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
    fontSize: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#151E30",
    height: "82%",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    paddingBottom: 25,
    borderWidth: 1,
    borderColor: "#303B50",
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 15,
  },

  modalHeadingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  modalIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#263044",
    alignItems: "center",
    justifyContent: "center",
  },

  modalTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  modalDivider: {
    height: 1,
    backgroundColor: "#303B50",
  },

  policyContent: {
    paddingVertical: 20,
  },

  policyText: {
    color: "#C5CBD5",
    fontSize: 13,
    lineHeight: 23,
  },

  closeButton: {
    backgroundColor: "#FBBF24",
    padding: 15,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 10,
  },

  closeButtonText: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "bold",
  },
});
