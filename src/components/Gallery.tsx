import { useState, useRef, useEffect } from "react";
import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

export const Gallery = () => {
  const [images, setImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load images from local storage or default content
  useEffect(() => {
    const savedImages = localStorage.getItem("hawi_ray_gallery");
    if (savedImages) {
      try {
        setImages(JSON.parse(savedImages));
      } catch (e) {
        setImages(CONTENT.gallery);
      }
    } else {
      setImages(CONTENT.gallery);
    }
  }, []);

  // Save images to local storage whenever they change
  const saveImages = (newImages: string[]) => {
    setImages(newImages);
    localStorage.setItem("hawi_ray_gallery", JSON.stringify(newImages));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileList = Array.from(files);
    
    fileList.forEach(file => {
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload image files only");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          saveImages([result, ...images]);
          toast.success("New memory added! ❤️");
        }
      };
      reader.onerror = () => {
        toast.error("Failed to read the image");
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    saveImages(newImages);
    toast.info("Memory removed");
  };

  return (
    <Section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-4xl md:text-5xl font-serif text-rose-900 text-center mb-4">
          Our Favorite Moments
        </h2>
        <p className="text-center text-slate-500 mb-16 font-light italic">
          Click the heart to add more of our beautiful memories together
        </p>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {/* Add Photo Button Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            onClick={() => fileInputRef.current?.click()}
            className="relative h-64 flex flex-col items-center justify-center border-2 border-dashed border-rose-200 rounded-2xl bg-rose-50/30 cursor-pointer hover:bg-rose-50 hover:border-rose-300 transition-all group overflow-hidden break-inside-avoid"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-4">
              <Plus className="text-rose-400 group-hover:scale-125 transition-transform" size={32} />
            </div>
            <span className="text-rose-800 font-serif text-lg">Add New Memory</span>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleUpload}
              accept="image/*"
              multiple
              className="hidden"
            />
          </motion.div>

          {/* Image Cards */}
          <AnimatePresence mode="popLayout">
            {images.map((img, i) => (
              <motion.div
                key={img.substring(0, 100) + i}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative group overflow-hidden rounded-2xl shadow-lg break-inside-avoid"
              >
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay with Actions */}
                <div className="absolute inset-0 bg-rose-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                    <ImageIcon size={20} />
                  </div>
                  
                  {/* Delete button (only show for uploaded images or allow all?) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(i);
                    }}
                    className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-rose-500/80 backdrop-blur-md rounded-full text-white transition-colors"
                    title="Remove memory"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};