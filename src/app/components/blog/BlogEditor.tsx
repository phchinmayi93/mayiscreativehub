
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  useEditor,
  EditorContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  type NodeViewProps,
} from "@tiptap/react";

import { mergeAttributes } from "@tiptap/core";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";

interface BlogEditorProps {
  content?: string;
  onChange: (content: string) => void;
}

type ImageAlignment = "left" | "center" | "right";

interface UploadedImage {
  src: string;
  alt: string;
}

// ============================================
// IMAGE NODE VIEW
// Drag resizing + editable caption
// ============================================

function ImageNodeView({
  node,
  updateAttributes,
  selected,
}: NodeViewProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  const [resizing, setResizing] = useState(false);

  const width = node.attrs.width || "100%";
  const alignment: ImageAlignment =
    node.attrs.alignment || "center";

  const caption = node.attrs.caption || "";

  function handleResizeStart(
    event: ReactPointerEvent<HTMLButtonElement>
  ) {
    event.preventDefault();
    event.stopPropagation();

    const image = imageRef.current;
    if (!image) return;

    const editorElement = image.closest(".tiptap");

    if (!editorElement) return;

    const editorWidth =
      editorElement.getBoundingClientRect().width;

    const startX = event.clientX;

    const currentWidth =
      image.getBoundingClientRect().width;

    const initialPercentage =
      (currentWidth / editorWidth) * 100;

    setResizing(true);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const difference = moveEvent.clientX - startX;

      const newPercentage = Math.min(
        100,
        Math.max(
          20,
          initialPercentage +
            (difference / editorWidth) * 100
        )
      );

      updateAttributes({
        width: `${Math.round(newPercentage)}%`,
      });
    };

    const handlePointerUp = () => {
      setResizing(false);

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener(
        "pointerup",
        handlePointerUp
      );
    };

    window.addEventListener(
      "pointermove",
      handlePointerMove
    );

    window.addEventListener(
      "pointerup",
      handlePointerUp
    );
  }

  const alignmentStyle = {
    left: "0 auto 0 0",
    center: "0 auto",
    right: "0 0 0 auto",
  };

  return (
    <NodeViewWrapper
      className="blog-image-node"
      data-dragging={resizing ? "true" : "false"}
      style={{
        width,
        maxWidth: "100%",
        margin: `${alignmentStyle[alignment]} 20px`,
      }}
    >
      <figure className="relative m-0">

        {/* IMAGE */}

        <div
          className={`relative ${
            selected ? "ring-2 ring-blue-500 rounded-lg" : ""
          }`}
        >
          <img
            ref={imageRef}
            src={node.attrs.src}
            alt={node.attrs.alt || "Blog image"}
            title={node.attrs.title || ""}
            draggable={false}
            className="block h-auto w-full max-w-full rounded-lg"
          />

          {/* DRAG RESIZE HANDLE */}

          <button
            type="button"
            title="Drag to resize image"
            onPointerDown={handleResizeStart}
            className="absolute bottom-1 right-1 z-10 flex h-8 w-8 cursor-se-resize items-center justify-center rounded-md border-2 border-white bg-blue-600 text-white shadow-lg hover:bg-blue-700"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M8 16L16 8M10 20L20 10M14 20L20 14" />
            </svg>
          </button>
        </div>

        {/* CAPTION */}

        <figcaption className="mt-3">

          <input
            type="text"
            value={caption}
            onChange={(event) =>
              updateAttributes({
                caption: event.target.value,
              })
            }
            placeholder="Write an image caption..."
            className="w-full rounded-md border border-transparent bg-gray-50 px-3 py-2 text-center text-sm italic text-gray-600 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white"
          />

        </figcaption>

      </figure>
    </NodeViewWrapper>
  );
}

// ============================================
// CUSTOM IMAGE EXTENSION
// ============================================

const CustomImage = Image.extend({

  addAttributes() {
    return {
      ...this.parent?.(),

      width: {
        default: "100%",

        parseHTML: (element) => {
          const figure = element.closest("figure");

          return (
            figure?.getAttribute("data-width") ||
            element.getAttribute("data-width") ||
            (element as HTMLElement).style.width ||
            "100%"
          );
        },

        renderHTML: (attributes) => ({
          "data-width": attributes.width || "100%",
        }),
      },

      alignment: {
        default: "center",

        parseHTML: (element) => {
          const figure = element.closest("figure");

          return (
            figure?.getAttribute("data-alignment") ||
            element.getAttribute("data-alignment") ||
            "center"
          );
        },

        renderHTML: (attributes) => ({
          "data-alignment": attributes.alignment || "center",
        }),
      },

      caption: {
        default: "",

        parseHTML: (element) => {
          const figure = element.closest("figure");

          return (
            figure?.querySelector("figcaption")?.textContent ||
            element.getAttribute("data-caption") ||
            ""
          );
        },

        renderHTML: (attributes) => ({
          "data-caption": attributes.caption || "",
        }),
      },
    };
  },

  // Read existing figure HTML and normal image HTML.
  parseHTML() {
    return [
      {
        tag: "figure[data-type='blog-image']",
        getAttrs: (element) => {
          const figure = element as HTMLElement;
          const image = figure.querySelector("img");

          if (!image) return false;

          return {
            src: image.getAttribute("src"),
            alt: image.getAttribute("alt") || "",
            title: image.getAttribute("title") || "",
            width:
              figure.getAttribute("data-width") ||
              image.getAttribute("data-width") ||
              "100%",
            alignment:
              figure.getAttribute("data-alignment") ||
              "center",
            caption:
              figure.querySelector("figcaption")?.textContent ||
              "",
          };
        },
      },
      {
        tag: "img[src]",
      },
    ];
  },

  // Save the image and caption as semantic HTML.
  renderHTML({ HTMLAttributes }) {
    const {
      width,
      alignment,
      caption,
      ...imageAttributes
    } = HTMLAttributes;

    const alignmentValue =
      alignment || "center";

    let margin = "20px auto";

    if (alignmentValue === "left") {
      margin = "20px auto 20px 0";
    }

    if (alignmentValue === "right") {
      margin = "20px 0 20px auto";
    }

    const figureAttributes = {
      "data-type": "blog-image",
      "data-width": width || "100%",
      "data-alignment": alignmentValue,
      style: `width: ${width || "100%"}; max-width: 100%; margin: ${margin};`,
    };

    return [
      "figure",
      figureAttributes,
      [
        "img",
        mergeAttributes(imageAttributes, {
          "data-width": width || "100%",
          "data-alignment": alignmentValue,
          style: "display:block;width:100%;height:auto;max-width:100%;",
        }),
      ],
      ...(caption
        ? [
            [
              "figcaption",
              {
                style:
                  "text-align:center;font-size:14px;color:#64748b;font-style:italic;margin-top:8px;",
              },
              caption,
            ],
          ]
        : []),
    ];
  },

  // Custom React image editor.
  addNodeView() {
    return ReactNodeViewRenderer(ImageNodeView);
  },
});

// ============================================
// MAIN BLOG EDITOR
// ============================================

export default function BlogEditor({
  content = "",
  onChange,
}: BlogEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const insertionPositionRef = useRef<number | null>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");

  const [imageWidth, setImageWidth] = useState(100);

  const [selectedAlignment, setSelectedAlignment] =
    useState<ImageAlignment>("center");

  // ============================================
  // INITIALIZE EDITOR
  // ============================================

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: false,
        underline: false,
      }),

      Underline,

      CustomImage.configure({
        inline: false,
        allowBase64: false,
      }),

      Link.configure({
        openOnClick: false,
        autolink: true,

        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),

      Placeholder.configure({
        placeholder: "Start writing your blog content here...",
      }),
    ],

    content,

    immediatelyRender: false,

    editorProps: {
      attributes: {
        class:
          "tiptap prose prose-lg max-w-none min-h-[400px] focus:outline-none p-5 text-gray-800",
      },
    },

    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },

    onSelectionUpdate({ editor }) {
      if (editor.isActive("image")) {
        const attributes = editor.getAttributes("image");

        setImageWidth(
          parseInt(String(attributes.width || "100"), 10) || 100
        );

        setSelectedAlignment(
          attributes.alignment || "center"
        );
      }
    },
  });

  // ============================================
  // SYNC CONTENT
  // ============================================

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || "");
    }
  }, [content, editor]);

  // ============================================
  // URL VALIDATION
  // ============================================

  function getValidUrl(value: string): string | null {
    try {
      const url = new URL(value);

      if (
        url.protocol !== "https:" &&
        url.protocol !== "http:"
      ) {
        return null;
      }

      return url.href;
    } catch {
      return null;
    }
  }

  // ============================================
  // BUTTON STYLE
  // ============================================

  const buttonClass = (active: boolean) =>
    `rounded-lg px-4 py-2.5 text-sm font-medium transition ${
      active
        ? "bg-blue-600 text-white"
        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }`;

  // ============================================
  // SAVE CURSOR POSITION
  // ============================================

  function saveInsertionPosition() {
    if (!editor) return;

    insertionPositionRef.current =
      editor.state.selection.from;
  }

  // ============================================
  // ADD LINK
  // ============================================

  function addLink() {
    if (!editor) return;

    const previousUrl =
      editor.getAttributes("link").href || "";

    const input = window.prompt(
      "Enter website URL:",
      previousUrl
    );

    if (input === null) return;

    if (!input.trim()) {
      editor.chain().focus().unsetLink().run();
      return;
    }

    const url = getValidUrl(input.trim());

    if (!url) {
      alert("Please enter a valid HTTP or HTTPS URL.");
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  }

  // ============================================
  // ADD IMAGE URL
  // ============================================

  function addImageUrl() {
    if (!editor) return;

    const input = window.prompt("Enter image URL:");

    if (!input) return;

    const url = getValidUrl(input.trim());

    if (!url) {
      alert("Please enter a valid image URL.");
      return;
    }

   editor
  .chain()
  .focus()
  .setImage({
    src: url,
    alt: "Blog image",
    width: 1000,
    alignment: "center",
    caption: "",
  } as any)
  .run();
 
  }

  // ============================================
  // MULTIPLE IMAGE UPLOAD
  // ============================================

  async function handleImageUpload(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.target.files || []
    );

    if (!files.length || !editor) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    const validFiles = files.filter((file) => {
      if (!allowedTypes.includes(file.type)) {
        alert(`${file.name}: Unsupported image format.`);
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name}: Maximum image size is 5MB.`);
        return false;
      }

      return true;
    });

    if (!validFiles.length) {
      event.target.value = "";
      return;
    }

    const savedPosition =
      insertionPositionRef.current ??
      editor.state.selection.from;

    try {
      setUploading(true);

      const uploadedImages: UploadedImage[] = [];

      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];

        setUploadProgress(
          `Uploading image ${i + 1} of ${validFiles.length}: ${file.name}`
        );

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(
          "/api/cloudinary/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();

        if (
          !response.ok ||
          !data.success ||
          !data.imageUrl
        ) {
          throw new Error(
            data.message || `Upload failed: ${file.name}`
          );
        }

        uploadedImages.push({
          src: data.imageUrl,
          alt: file.name,
        });
      }

      // Create image blocks with captions.
      const imageNodes = uploadedImages.flatMap((image) => [
        {
          type: "image",
          attrs: {
            src: image.src,
            alt: image.alt,
            title: image.alt,
            width: "100%",
            alignment: "center",
            caption: "",
          },
        },
        {
          type: "paragraph",
        },
      ]);

      const safePosition = Math.min(
        savedPosition,
        editor.state.doc.content.size
      );

      const inserted = editor.commands.insertContentAt(
        safePosition,
        imageNodes,
        {
          updateSelection: true,
        }
      );

      if (!inserted) {
        throw new Error(
          "Images uploaded but could not be inserted into the editor."
        );
      }

      insertionPositionRef.current = null;

      const imageCount = editor.state.doc.descendants(
        (node) => node.type.name === "image"
      );

      console.log("Images uploaded:", uploadedImages.length);
      console.log("Image nodes in editor:", imageCount);

      alert(
        `${uploadedImages.length} images uploaded and inserted successfully!`
      );

    } catch (error) {
      console.error("Image upload error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to upload images."
      );

    } finally {
      setUploading(false);
      setUploadProgress("");
      event.target.value = "";
    }
  }

  // ============================================
  // RESIZE IMAGE USING PRESETS
  // ============================================

  function resizeImage(width: number) {
    if (!editor || !editor.isActive("image")) return;

    setImageWidth(width);

    editor
      .chain()
      .focus()
      .updateAttributes("image", {
        width: `${width}%`,
      })
      .run();
  }

  // ============================================
  // ALIGN IMAGE
  // ============================================

  function alignImage(alignment: ImageAlignment) {
    if (!editor || !editor.isActive("image")) return;

    setSelectedAlignment(alignment);

    editor
      .chain()
      .focus()
      .updateAttributes("image", {
        alignment,
      })
      .run();
  }

  // ============================================
  // DELETE IMAGE
  // ============================================

  function removeSelectedImage() {
    if (!editor || !editor.isActive("image")) return;

    editor
      .chain()
      .focus()
      .deleteSelection()
      .run();
  }

  // ============================================
  // LOADING STATE
  // ============================================

  if (!editor) {
    return (
      <div className="rounded-xl border border-gray-300 bg-white p-8 text-center text-gray-500">
        Loading blog editor...
      </div>
    );
  }

  const imageSelected = editor.isActive("image");

  // ============================================
  // EDITOR UI
  // ============================================

  return (
    <div className="overflow-hidden rounded-xl border border-gray-300 bg-white">

      {/* TOOLBAR */}

      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 p-3">

        {/* FORMATTING */}

        <button
          type="button"
          className={buttonClass(editor.isActive("bold"))}
          onClick={() =>
            editor.chain().focus().toggleBold().run()
          }
        >
          B
        </button>

        <button
          type="button"
          className={buttonClass(editor.isActive("italic"))}
          onClick={() =>
            editor.chain().focus().toggleItalic().run()
          }
        >
          <i>I</i>
        </button>

        <button
          type="button"
          className={buttonClass(editor.isActive("underline"))}
          onClick={() =>
            editor.chain().focus().toggleUnderline().run()
          }
        >
          <u>U</u>
        </button>

        <button
          type="button"
          className={buttonClass(editor.isActive("strike"))}
          onClick={() =>
            editor.chain().focus().toggleStrike().run()
          }
        >
          <s>S</s>
        </button>

        <div className="mx-1 h-8 border-l border-gray-300" />

        {/* HEADINGS */}

        {[1, 2, 3].map((level) => (
          <button
            key={level}
            type="button"
            className={buttonClass(
              editor.isActive("heading", { level })
            )}
            onClick={() =>
              editor
                .chain()
                .focus()
                .toggleHeading({
                  level: level as 1 | 2 | 3,
                })
                .run()
            }
          >
            H{level}
          </button>
        ))}

        <button
          type="button"
          className={buttonClass(editor.isActive("paragraph"))}
          onClick={() =>
            editor.chain().focus().setParagraph().run()
          }
        >
          P
        </button>

        <div className="mx-1 h-8 border-l border-gray-300" />

        {/* LISTS */}

        <button
          type="button"
          className={buttonClass(editor.isActive("bulletList"))}
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
        >
          • List
        </button>

        <button
          type="button"
          className={buttonClass(editor.isActive("orderedList"))}
          onClick={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
        >
          1. List
        </button>

        <button
          type="button"
          className={buttonClass(editor.isActive("blockquote"))}
          onClick={() =>
            editor.chain().focus().toggleBlockquote().run()
          }
        >
          Quote
        </button>

        <div className="mx-1 h-8 border-l border-gray-300" />

        {/* TEXT ALIGNMENT */}

        <button
          type="button"
          title="Align left"
          className={buttonClass(
            editor.isActive({ textAlign: "left" })
          )}
          onClick={() =>
            editor.chain().focus().setTextAlign("left").run()
          }
        >
          ⇤
        </button>

        <button
          type="button"
          title="Align center"
          className={buttonClass(
            editor.isActive({ textAlign: "center" })
          )}
          onClick={() =>
            editor.chain().focus().setTextAlign("center").run()
          }
        >
          ☰
        </button>

        <button
          type="button"
          title="Align right"
          className={buttonClass(
            editor.isActive({ textAlign: "right" })
          )}
          onClick={() =>
            editor.chain().focus().setTextAlign("right").run()
          }
        >
          ⇥
        </button>

        <button
          type="button"
          title="Justify"
          className={buttonClass(
            editor.isActive({ textAlign: "justify" })
          )}
          onClick={() =>
            editor.chain().focus().setTextAlign("justify").run()
          }
        >
          ▤
        </button>

        <div className="mx-1 h-8 border-l border-gray-300" />

        {/* LINK */}

        <button
          type="button"
          className={buttonClass(editor.isActive("link"))}
          onClick={addLink}
        >
          🔗 Link
        </button>

        {/* IMAGE URL */}

        <button
          type="button"
          className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-200"
          onClick={addImageUrl}
        >
          + Image URL
        </button>

        {/* MULTIPLE IMAGE UPLOAD */}

        <button
          type="button"
          disabled={uploading}
          onMouseDown={saveInsertionPosition}
          onClick={() => fileInputRef.current?.click()}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {uploading
            ? "Uploading..."
            : "☁ Upload Images"}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          hidden
          onChange={handleImageUpload}
        />

        <div className="mx-1 h-8 border-l border-gray-300" />

        {/* UNDO */}

        <button
          type="button"
          disabled={!editor.can().undo()}
          className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-200 disabled:opacity-40"
          onClick={() =>
            editor.chain().focus().undo().run()
          }
        >
          ↶ Undo
        </button>

        {/* REDO */}

        <button
          type="button"
          disabled={!editor.can().redo()}
          className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-200 disabled:opacity-40"
          onClick={() =>
            editor.chain().focus().redo().run()
          }
        >
          ↷ Redo
        </button>

      </div>

      {/* UPLOAD PROGRESS */}

      {uploading && (
        <div className="border-b border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
          {uploadProgress}
        </div>
      )}

      {/* IMAGE CONTROLS */}

      {imageSelected && (
        <div className="border-b border-blue-200 bg-blue-50 p-4">

          <div className="flex flex-wrap items-end gap-5">

            {/* WIDTH */}

            <div className="min-w-[220px] flex-1">

              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-800">
                  Image Width
                </label>

                <span className="rounded-md bg-white px-3 py-1 text-sm font-bold text-blue-700">
                  {imageWidth}%
                </span>
              </div>

              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={imageWidth}
                onChange={(e) =>
                  resizeImage(Number(e.target.value))
                }
                className="w-full cursor-pointer accent-blue-600"
              />

              <div className="mt-2 flex flex-wrap gap-2">
                {[25, 50, 75, 100].map((width) => (
                  <button
                    key={width}
                    type="button"
                    onClick={() => resizeImage(width)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      imageWidth === width
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {width}%
                  </button>
                ))}
              </div>

            </div>

            {/* ALIGNMENT */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Image Alignment
              </label>

              <div className="flex flex-wrap gap-2">

                {(["left", "center", "right"] as const).map(
                  (alignment) => (
                    <button
                      key={alignment}
                      type="button"
                      onClick={() => alignImage(alignment)}
                      className={`rounded-md px-3 py-2 text-sm ${
                        selectedAlignment === alignment
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-700"
                      }`}
                    >
                      {alignment === "left"
                        ? "⇤ Left"
                        : alignment === "center"
                          ? "☰ Center"
                          : "⇥ Right"}
                    </button>
                  )
                )}

              </div>
            </div>

            {/* DELETE */}

            <button
              type="button"
              onClick={removeSelectedImage}
              className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              🗑 Delete Image
            </button>

          </div>

          <p className="mt-3 text-xs text-blue-800">
            Drag the blue corner handle to resize. Edit the caption directly below the image.
          </p>

        </div>
      )}

      {/* EDITOR CONTENT */}

      <div className="min-h-[400px]">
        <EditorContent editor={editor} />
      </div>

      {/* FOOTER */}

      <div className="flex justify-between border-t border-gray-200 px-4 py-3 text-xs text-gray-500">
        <span>Rich Text Editor</span>

        <span>
          {editor.getText().length} characters
        </span>
      </div>

      {/* STYLES */}

      <style jsx global>{`
        .ProseMirror img {
          display: block;
          max-width: 100%;
          height: auto;
          border-radius: 10px;
        }

        .ProseMirror figure {
          position: relative;
        }

        .ProseMirror figure figcaption {
          text-align: center;
        }

        .ProseMirror ul,
        .ProseMirror ol {
          padding-left: 1.5rem;
        }

        .ProseMirror p.is-editor-empty:first-child::before {
          color: #9ca3af;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
      `}</style>

    </div>
  );
}
