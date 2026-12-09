import React from "react";
import { type VariantProps, tv } from "tailwind-variants";

export const imagePreviewVariants = tv({
  base: `
   rounded-lg overflow-hidden
  `,
});

export const imagePreviewImageVariants = tv({
  base: `
   w-full h-full object-cover
  `,
});

interface ImageFilePreviewProps
  extends
    VariantProps<typeof imagePreviewVariants>,
    React.ComponentProps<"img"> {
  imageClassName?: string;
}

export default function ImagePreview({
  className,
  imageClassName,
  ...props
}: ImageFilePreviewProps) {
  return (
    <div className={imagePreviewVariants({ className })} {...props}>
      <img
        className={imagePreviewImageVariants({ className: imageClassName })}
        {...props}
      />
    </div>
  );
}
