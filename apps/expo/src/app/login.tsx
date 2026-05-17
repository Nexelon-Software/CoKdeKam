import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import {
  ArrowLeft,
  CircleAlert,
  CircleCheck,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from "lucide-react-native";

import { signUpPasswordSchema } from "@cokdekam/validators";

import { authClient } from "~/utils/auth";
function RequirementRow({
  met,
  text,
  isLast,
}: {
  met: boolean;
  text: string;
  isLast?: boolean;
}) {
  const Icon = met ? CircleCheck : CircleAlert;
  const color = met ? "#1e4d3c" : "#c0392b";
  return (
    <View style={[styles.requirementRow, isLast && styles.requirementRowLast]}>
      <Icon size={16} color={color} />
      <Text style={[styles.requirementText, { color }]}>{text}</Text>
    </View>
  );
}

export default function LoginScreen() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (session?.user) {
      router.replace("/(tabs)/profil");
    }
  }, [session?.user]);

  const showPasswordRequirements = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setPasswordFocused(true);
  };

  const hidePasswordRequirements = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setPasswordFocused(false);
  };

  useEffect(() => {
    if (mode === "login") {
      setPasswordFocused(false);
    }
    setLoginError(null);
  }, [mode]);

  const handleEmailLogin = async () => {
    if (!email || !password) {
      setLoginError("Prosím zadajte e-mail a heslo.");
      return;
    }

    setLoginError(null);
    setIsLoading(true);
    try {
      console.log("signIn.email", email, password);
      const result = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/(tabs)/profil",
      });

      // `better-auth` may return an error object instead of throwing,
      // so handle both returned-error and thrown-error cases.
      const returnedError =
        (result as any)?.error ??
        (result as any)?.data?.error ??
        (result as any)?.data?.errors?.[0];
      if (returnedError) {
        // Keep the message Slovak and user-friendly (avoid leaking raw server/internal errors).
        setLoginError("Nesprávny e-mail alebo heslo.");
        return;
      }

      console.log("signIn.email success", result);

      // Test getting session immediately after login
      const session = await authClient.getSession();
      console.log("IMMEDIATE SESSION AFTER LOGIN:", session);

      // Test getting cookies immediately after login
      const cookies = authClient.getCookie();
      console.log("IMMEDIATE COOKIES AFTER LOGIN:", cookies);

      router.replace("/(tabs)/profil");
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Nepodarilo sa prihlásiť. Skúste to prosím znova.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordlessLogin = async () => {
    // Only allow passwordless login in development mode
    if (process.env.NODE_ENV !== "development" && !__DEV__) {
      Alert.alert(
        "Chyba",
        "Passwordless login is only available in development",
      );
      return;
    }

    const isSignup = mode === "signup";

    if (!email) {
      Alert.alert("Chyba", "Prosím zadajte e-mailovú adresu");
      return;
    }

    if (isSignup && !name.trim()) {
      Alert.alert("Chyba", "Prosím zadajte meno");
      return;
    }

    setIsLoading(true);
    try {
      console.log("passwordlessEmail", email, isSignup ? "signup" : "login");
      const { data, error } = await authClient.passwordlessEmail({
        email,
        ...(isSignup
          ? {
              allowCreate: true,
              name: name.trim(),
            }
          : {}),
      });

      if (error) {
        console.error("Passwordless login error:", error);
        Alert.alert(
          "Chyba",
          error.message ??
            (isSignup
              ? "Nepodarilo sa vytvoriť účet bez hesla"
              : "Nepodarilo sa prihlásiť bez hesla"),
        );
        return;
      }

      console.log("passwordlessEmail success", data);

      // Test getting session immediately after login
      const session = await authClient.getSession();
      console.log("IMMEDIATE SESSION AFTER PASSWORDLESS LOGIN:", session);

      router.replace("/(tabs)/profil");
    } catch (error) {
      console.error("Passwordless login error:", error);
      Alert.alert(
        "Chyba",
        error instanceof Error
          ? error.message
          : "Nepodarilo sa prihlásiť bez hesla",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSignup = async () => {
    if (!name || !email || !password || !repeatPassword) {
      Alert.alert("Chyba", "Prosím vyplňte všetky polia");
      return;
    }

    const passwordResult = signUpPasswordSchema.safeParse({
      password,
      repeatPassword,
    });
    if (!passwordResult.success) {
      const firstIssue = passwordResult.error.issues[0];
      Alert.alert("Chyba", firstIssue?.message ?? "Neplatné heslo");
      return;
    }

    setIsLoading(true);
    try {
      console.log("signUp.email", name, email, password);
      const result = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/(tabs)/profil",
      });
      console.log("signUp.email success", result);

      // Test getting session immediately after signup
      const session = await authClient.getSession();
      console.log("IMMEDIATE SESSION AFTER SIGNUP:", session);

      // Navigation will be handled automatically by auth state change
      router.replace("/(tabs)/profil");
    } catch (error) {
      console.error("Signup error:", error);
      Alert.alert(
        "Chyba",
        error instanceof Error ? error.message : "Nepodarilo sa vytvoriť účet",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      console.log("signIn.social", "google");
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/(tabs)/profil",
      });
      console.log("signIn.social result:", JSON.stringify(result, null, 2));

      // The result should contain a URL that needs to be opened
      if (result.data?.url && result.data.redirect) {
        console.log("OAuth URL generated, browser should open automatically");
      }
    } catch (error) {
      console.error("Google login error:", error);
      Alert.alert("Chyba", "Nepodarilo sa prihlásiť cez Google");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    router.push("/(tabs)/profil");
  };

  const handleForgotPassword = async () => {
    // In production builds, never use the dev server URL (often points to localhost/LAN).
    const baseUrl = __DEV__
      ? (process.env.EXPO_PUBLIC_SERVER_URL ?? "https://cokdekam.sk")
      : "https://cokdekam.sk";
    const url = `${baseUrl.replace(/\/$/, "")}/forgot-password`;
    await WebBrowser.openBrowserAsync(url);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "android" ? "height" : undefined}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={handleGoBack}>
            <ArrowLeft size={24} color="#2d3436" />
          </Pressable>
          <Text style={styles.headerTitle}>
            {mode === "login" ? "Prihlásenie" : "Registrácia"}
          </Text>
        </View>

        {/* Login/Signup Form */}
        <View style={styles.formContainer}>
          <View style={styles.formCard}>
            <View style={styles.iconContainer}>
              {mode === "login" ? (
                <LogIn size={32} color="#1e4d3c" />
              ) : (
                <UserPlus size={32} color="#1e4d3c" />
              )}
            </View>

            <Text style={styles.formTitle}>
              {mode === "login" ? "Vitajte späť!" : "Vytvorte si účet"}
            </Text>
            <Text style={styles.formSubtitle}>
              {mode === "login"
                ? "Prihláste sa do svojho účtu"
                : "Zaregistrujte sa a získajte prístup k všetkým príbehom"}
            </Text>

            {/* Mode Toggle */}
            <View style={styles.modeToggle}>
              <Pressable
                style={[
                  styles.modeButton,
                  mode === "login" && styles.modeButtonActive,
                ]}
                onPress={() => setMode("login")}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    mode === "login" && styles.modeButtonTextActive,
                  ]}
                >
                  Prihlásenie
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.modeButton,
                  mode === "signup" && styles.modeButtonActive,
                ]}
                onPress={() => setMode("signup")}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    mode === "signup" && styles.modeButtonTextActive,
                  ]}
                >
                  Registrácia
                </Text>
              </Pressable>
            </View>

            {/* Name Input - Only for signup */}
            {mode === "signup" && (
              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <User size={20} color="#636e72" />
                </View>
                <TextInput
                  style={styles.textInput}
                  placeholder="Meno"
                  placeholderTextColor="#636e72"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              </View>
            )}

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Mail size={20} color="#636e72" />
              </View>
              <TextInput
                style={styles.textInput}
                placeholder="E-mail"
                placeholderTextColor="#636e72"
                value={email}
                onChangeText={(next) => {
                  setEmail(next);
                  if (loginError) setLoginError(null);
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Password Input + Requirements */}
            <View>
              {/* Password Requirements - only in signup, when password focused */}
              {mode === "signup" && passwordFocused && (
                <View style={styles.passwordRequirements}>
                  <RequirementRow
                    met={password.length >= 8}
                    text="Aspoň 8 znakov"
                  />
                  <RequirementRow
                    met={/[A-Z]/.test(password)}
                    text="Aspoň jedno veľké písmeno"
                  />
                  <RequirementRow
                    met={/\d/.test(password)}
                    text="Aspoň jedna číslica"
                    isLast
                  />
                </View>
              )}

              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <Lock size={20} color="#636e72" />
                </View>
                <TextInput
                  style={styles.textInput}
                  placeholder="Heslo"
                  placeholderTextColor="#636e72"
                  value={password}
                  onChangeText={(next) => {
                    setPassword(next);
                    if (loginError) setLoginError(null);
                  }}
                  onFocus={showPasswordRequirements}
                  onBlur={hidePasswordRequirements}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {mode === "login" && loginError && (
                <Text style={styles.inlineError}>{loginError}</Text>
              )}
            </View>

            {/* Repeat Password Input - Only for signup */}
            {mode === "signup" && (
              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <Lock size={20} color="#636e72" />
                </View>
                <TextInput
                  style={styles.textInput}
                  placeholder="Zopakujte heslo"
                  placeholderTextColor="#636e72"
                  value={repeatPassword}
                  onChangeText={setRepeatPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            )}

            {/* Login/Signup Button */}
            <Pressable
              style={[styles.loginButton, isLoading && styles.buttonDisabled]}
              onPress={mode === "login" ? handleEmailLogin : handleEmailSignup}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading
                  ? mode === "login"
                    ? "Prihlasujem..."
                    : "Registrujem..."
                  : mode === "login"
                    ? "Prihlásiť sa"
                    : "Zaregistrovať sa"}
              </Text>
            </Pressable>

            {/* Passwordless Login Button - Only shown in development */}
            {(process.env.NODE_ENV === "development" || __DEV__) && (
              <Pressable
                style={[
                  styles.passwordlessButton,
                  isLoading && styles.buttonDisabled,
                ]}
                onPress={handlePasswordlessLogin}
                disabled={isLoading}
              >
                <Text style={styles.passwordlessButtonText}>
                  Prihlásiť sa bez hesla
                </Text>
              </Pressable>
            )}

            {/* Divider, Google, Forgot Password - Only when not in development */}
            {process.env.NODE_ENV !== "development" && !__DEV__ && (
              <>
                <View style={styles.divider}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>alebo</Text>
                  <View style={styles.dividerLine} />
                </View>

                <Pressable
                  style={[
                    styles.googleButton,
                    isLoading && styles.buttonDisabled,
                  ]}
                  onPress={handleGoogleLogin}
                  disabled={isLoading}
                >
                  <Text style={styles.googleButtonText}>
                    Prihlásiť sa cez Google
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.forgotPassword}
                  onPress={handleForgotPassword}
                >
                  <Text style={styles.forgotPasswordText}>
                    Zabudli ste heslo?
                  </Text>
                </Pressable>
              </>
            )}
          </View>
        </View>

        {/* Sign Up Link */}
        {/* <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Nemáte účet? </Text>
            <Pressable>
              <Text style={styles.signUpLink}>Zaregistrujte sa</Text>
            </Pressable>
          </View> */}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5e6e8",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#faf5f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "600",
    color: "#2d3436",
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  formCard: {
    backgroundColor: "#faf5f6",
    borderRadius: 20,
    padding: 32,
    borderWidth: 2,
    borderColor: "#e8d5d7",
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#e8d5d7",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#2d3436",
    textAlign: "center",
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 16,
    color: "#636e72",
    textAlign: "center",
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e8d5d7",
    marginBottom: 16,
    paddingHorizontal: 16,
    height: 52,
  },
  inputIcon: {
    marginRight: 12,
  },
  passwordRequirements: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e8d5d7",
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  requirementRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  requirementRowLast: {
    marginBottom: 0,
  },
  requirementText: {
    fontSize: 14,
    marginLeft: 8,
  },
  inlineError: {
    marginTop: 8,
    fontSize: 14,
    color: "#c0392b",
    fontWeight: "500",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#2d3436",
  },
  loginButton: {
    backgroundColor: "#1e4d3c",
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 8,
  },
  loginButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  passwordlessButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1e4d3c",
    marginBottom: 16,
  },
  passwordlessButtonText: {
    color: "#1e4d3c",
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e8d5d7",
  },
  dividerText: {
    fontSize: 14,
    color: "#636e72",
    marginHorizontal: 16,
  },
  googleButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e8d5d7",
    marginBottom: 24,
  },
  googleButtonText: {
    color: "#2d3436",
    fontSize: 16,
    fontWeight: "500",
  },
  forgotPassword: {
    alignSelf: "center",
    marginBottom: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: "#1e4d3c",
    fontWeight: "500",
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  signUpText: {
    fontSize: 14,
    color: "#636e72",
  },
  signUpLink: {
    fontSize: 14,
    color: "#1e4d3c",
    fontWeight: "600",
  },
  modeToggle: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#e8d5d7",
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  modeButtonActive: {
    backgroundColor: "#1e4d3c",
  },
  modeButtonText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#636e72",
  },
  modeButtonTextActive: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
