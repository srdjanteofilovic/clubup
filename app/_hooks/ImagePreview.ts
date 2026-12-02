import { useEffect, useMemo } from "react";

function useImagePreview(file?: File) {
  const preview = useMemo(() => {
    if (!file) return "";

    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return preview;
}

export default useImagePreview;
