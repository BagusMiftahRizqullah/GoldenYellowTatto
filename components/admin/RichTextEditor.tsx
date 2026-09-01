"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import LinkExtension from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Quote,
  Undo,
  Redo,
  Loader2,
} from "lucide-react";
import { useCallback, useState, useEffect } from "react";
import MediaLibrary from "./MediaLibrary";
import { useRouter } from "next/navigation";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      ImageExtension.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: {
          class: "max-w-full h-auto rounded-lg my-4",
        },
      }),
      LinkExtension.configure({
        openOnClick: true,
        HTMLAttributes: {
          class: "text-[#D4AF37] underline hover:text-[#c4a22e]",
        },
      }),
      Underline,
      TextStyle,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none focus:outline-none min-h-[260px] px-5 py-4 text-[#1A1A1A] leading-relaxed",
      },
    },
  });

  const insertImage = useCallback(
    (url: string) => {
      if (editor) {
        editor.chain().focus().setImage({ src: url }).run();
      }
    },
    [editor]
  );

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl || "");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  }, [editor]);

  // Sinkronkan content editor saat value prop berubah dari luar (misal edit mode)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-[260px] bg-white border border-[#C4BCB3]/30 rounded-xl flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-[#D4AF37]" />
      </div>
    );
  }

  const btnBase =
    "p-1.5 rounded text-[#6B6561] hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-colors";
  const btnActive =
    "p-1.5 rounded text-[#D4AF37] bg-[#f5f3f0] transition-colors";

  return (
    <>
      <div className="border border-[#C4BCB3]/30 rounded-xl overflow-hidden bg-white">
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-2 border-b border-[#C4BCB3]/20 flex-wrap bg-[#f5f3f0]/50">
          {/* Undo / Redo */}
          <button
            onClick={() => editor.chain().focus().undo().run()}
            className={btnBase}
            title="Undo"
          >
            <Undo size={15} />
          </button>
          <button
            onClick={() => editor.chain().focus().redo().run()}
            className={btnBase}
            title="Redo"
          >
            <Redo size={15} />
          </button>

          <div className="w-px h-5 bg-[#C4BCB3]/30 mx-1" />

          {/* Bold */}
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={editor.isActive("bold") ? btnActive : btnBase}
            title="Bold"
          >
            <Bold size={15} />
          </button>
          {/* Italic */}
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={editor.isActive("italic") ? btnActive : btnBase}
            title="Italic"
          >
            <Italic size={15} />
          </button>
          {/* Underline */}
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={editor.isActive("underline") ? btnActive : btnBase}
            title="Underline"
          >
            <UnderlineIcon size={15} />
          </button>
          {/* Strike */}
          <button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={editor.isActive("strike") ? btnActive : btnBase}
            title="Strikethrough"
          >
            <Strikethrough size={15} />
          </button>
          {/* Code inline */}
          <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={editor.isActive("code") ? btnActive : btnBase}
            title="Inline Code"
          >
            <Code size={15} />
          </button>

          <div className="w-px h-5 bg-[#C4BCB3]/30 mx-1" />

          {/* Headings */}
          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={
              editor.isActive("heading", { level: 1 }) ? btnActive : btnBase
            }
            title="Heading 1"
          >
            <Heading1 size={15} />
          </button>
          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={
              editor.isActive("heading", { level: 2 }) ? btnActive : btnBase
            }
            title="Heading 2"
          >
            <Heading2 size={15} />
          </button>

          <div className="w-px h-5 bg-[#C4BCB3]/30 mx-1" />

          {/* Bullet list */}
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive("bulletList") ? btnActive : btnBase}
            title="Bullet List"
          >
            <List size={15} />
          </button>
          {/* Ordered list */}
          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive("orderedList") ? btnActive : btnBase}
            title="Ordered List"
          >
            <ListOrdered size={15} />
          </button>
          {/* Blockquote */}
          <button
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={editor.isActive("blockquote") ? btnActive : btnBase}
            title="Blockquote"
          >
            <Quote size={15} />
          </button>

          <div className="w-px h-5 bg-[#C4BCB3]/30 mx-1" />

          {/* Alignment */}
          <button
            onClick={() =>
              editor.chain().focus().setTextAlign("left").run()
            }
            className={
              editor.isActive({ textAlign: "left" }) ? btnActive : btnBase
            }
            title="Align Left"
          >
            <AlignLeft size={15} />
          </button>
          <button
            onClick={() =>
              editor.chain().focus().setTextAlign("center").run()
            }
            className={
              editor.isActive({ textAlign: "center" }) ? btnActive : btnBase
            }
            title="Align Center"
          >
            <AlignCenter size={15} />
          </button>
          <button
            onClick={() =>
              editor.chain().focus().setTextAlign("right").run()
            }
            className={
              editor.isActive({ textAlign: "right" }) ? btnActive : btnBase
            }
            title="Align Right"
          >
            <AlignRight size={15} />
          </button>

          <div className="w-px h-5 bg-[#C4BCB3]/30 mx-1" />

          {/* Link */}
          <button onClick={setLink} className={btnBase} title="Insert Link">
            <LinkIcon size={15} />
          </button>

          {/* Insert Image — opens MediaLibrary */}
          <button
            onClick={() => setMediaLibraryOpen(true)}
            className={btnBase}
            title="Insert Image"
          >
            <ImageIcon size={15} />
          </button>
        </div>

        {/* Content */}
        <EditorContent editor={editor} />
      </div>

      {/* Media Library Modal */}
      <MediaLibrary
        open={mediaLibraryOpen}
        onClose={() => setMediaLibraryOpen(false)}
        onSelect={insertImage}
        title="Insert Image"
      />
    </>
  );
}
