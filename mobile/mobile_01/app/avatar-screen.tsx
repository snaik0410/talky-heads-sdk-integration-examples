import { useRef, useCallback } from "react";
import { View, Button, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

const AVATAR_HOST_URL = "https://your-avatar-host.example.com";

export default function AvatarScreen() {
  const webViewRef = useRef<WebView>(null);

  const triggerSpeech = useCallback((text: string) => {
    webViewRef.current?.postMessage(
      JSON.stringify({ type: "speak", text }),
    );
  }, []);

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: AVATAR_HOST_URL }}
        style={styles.webview}
        javaScriptEnabled
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        onMessage={(event) => {
          const data = JSON.parse(event.nativeEvent.data);
          if (data.type === "speech-end") {
            // Handle speech completion
          }
        }}
      />
      <Button
        title="Say Hello"
        onPress={() => triggerSpeech("Hello from mobile!")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
});
