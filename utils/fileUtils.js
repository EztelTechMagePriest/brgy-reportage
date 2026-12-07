import { Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";

const IMAGE_FOLDER = "images";

function isAlreadyPersisted(uri) {
  try {
    return uri.startsWith(new Directory(Paths.document, IMAGE_FOLDER).uri);
  } catch {
    return false;
  }
}

// Copies a picked image (which lives in a temporary cache the OS may clear) into the
// app's document directory so it survives restarts. Returns the new permanent URI.
// Falls back to the original URI if copying is not possible (e.g. on web).
export async function persistImageAsync(uri) {
  if (!uri || Platform.OS === "web" || !uri.startsWith("file:") || isAlreadyPersisted(uri)) {
    return uri || "";
  }

  try {
    const folder = new Directory(Paths.document, IMAGE_FOLDER);
    if (!folder.exists) {
      folder.create({ intermediates: true });
    }

    const extensionMatch = uri.match(/\.([a-zA-Z0-9]+)(?:\?.*)?$/);
    const extension = extensionMatch ? extensionMatch[1].toLowerCase() : "jpg";
    const fileName = `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${extension}`;
    const destination = new File(folder, fileName);

    await new File(uri).copy(destination);
    return destination.uri;
  } catch (error) {
    console.warn("Could not persist image, using original URI.", error);
    return uri;
  }
}
