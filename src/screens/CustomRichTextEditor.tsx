import React, { useRef, useState } from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import { WebView } from "react-native-webview";

const CustomRichTextEditor = ({
  onChangeText,
}: {
  onChangeText: (path: string, value: string) => void;
}) => {
  const webViewRef = useRef<WebView>(null);
  const [content, setContent] = useState("");

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 16px;
            font-size: 16px;
            line-height: 1.5;
          }
          #editor {
            min-height: 200px;
            outline: none;
            color: #333;
          }
          #editor:empty:before {
            content: attr(placeholder);
            color: #999;
          }
          .bold {
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div 
          id="editor" 
          contenteditable="true" 
          placeholder="Start typing..."
        ></div>
        
        <script>
          const editor = document.getElementById('editor');
          
          // Send content updates to React Native
          editor.addEventListener('input', () => {
            const html = editor.innerHTML;
            const text = editor.innerText;
            console.log("SENDING", html)
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'content',
              html: html,
              text: text
            }));
          });
          editor.addEventListener('keyup', () => {
            const html = editor.innerHTML;
            const text = editor.innerText;
            console.log("SENDING", html)
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'content',
              html: html,
              text: text
            }));
          });

          
          // Handle commands from React Native
          document.addEventListener('message', (event) => {
            const data = JSON.parse(event.data);
            
            if (data.command === 'bold') {
              document.execCommand('bold', false, null);
              editor.focus();
            } else if (data.command === 'insertUnorderedList') {
              document.execCommand('insertUnorderedList', false, null);
              editor.focus();
            } else if (data.command === 'getContent') {
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'getContent',
                html: editor.innerHTML,
                text: editor.innerText
              }));
            } else if (data.command === 'setContent') {
              editor.innerHTML = data.content;
          });
          
          // Initial focus
          editor.focus();
        </script>
      </body>
    </html>
  `;

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log("TEST", data);

      if (data.type === "content") {
        onChangeText("script", data.text);
        setContent(data.text);
      } else if (data.type === "getContent") {
        console.log("HTML:", data.html);
        console.log("Text:", data.text);
      }
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  };

  const sendCommand = (command: any, params = {}) => {
    const message = JSON.stringify({ command, ...params });
    webViewRef.current?.postMessage(message);
  };

  // const toggleBold = () => {
  //   sendCommand("bold");
  // };

  // const toggleBulletList = () => {
  //   sendCommand("insertUnorderedList");
  // };
  const toggleBold = () => {
    webViewRef.current?.injectJavaScript(`
    document.execCommand('bold', false, null);
    document.getElementById('editor').focus();
    true;
  `);
  };

  const toggleBulletList = () => {
    webViewRef.current?.injectJavaScript(`
    document.execCommand('insertUnorderedList', false, null);
    document.getElementById('editor').focus();
    true;
  `);
  };

  const getContent = () => {
    sendCommand("getContent");
  };

  const setContentHTML = (html: any) => {
    sendCommand("setContent", { content: html });
  };

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.button} onPress={toggleBold}>
          <Text style={styles.buttonText}>B</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={toggleBulletList}>
          <Text style={styles.buttonText}>•</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity style={styles.button} onPress={getContent}>
          <Text style={styles.buttonText}>Get</Text>
        </TouchableOpacity> */}
      </View>

      <View style={styles.editorContainer}>
        <WebView
          ref={webViewRef}
          source={{ html: htmlContent }}
          onMessage={handleMessage}
          style={styles.webview}
          scrollEnabled={true}
          originWhitelist={["*"]}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          // Disable zoom
          scalesPageToFit={false}
          // Improve keyboard handling
          keyboardDisplayRequiresUserAction={false}
          onLoadEnd={() => {
            console.log("WebView loaded");
            // Test if messaging works
            webViewRef.current?.injectJavaScript(`
      console.log('WebView bridge test');
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'test',
          message: 'Bridge is working'
        }));
      }
      true;
    `);
          }}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.infoText}>Characters: {content.length}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.infoText}>{content}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  toolbar: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#f5f5f5",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    alignItems: "center",
  },
  button: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    backgroundColor: "#fff",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  editorContainer: {
    flex: 1,
    backgroundColor: "#fff",
    height: 200,
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
  info: {
    padding: 10,
    backgroundColor: "#f9f9f9",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  infoText: {
    fontSize: 12,
    color: "#666",
  },
});

export default CustomRichTextEditor;
