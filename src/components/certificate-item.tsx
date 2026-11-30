"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type MouseEvent } from "react";
import { HiXMark } from "react-icons/hi2";

type CertificateItemProps = {
   imageUrl: string;
   title: string;
   issuer: string;
   issuerUrl: string;
};

const VIEWER_IMAGE_SIZES = "(max-width: 928px) calc(100vw - 2rem), 896px";

export default function CertificateItem({
   imageUrl,
   title,
   issuer,
   issuerUrl,
}: CertificateItemProps) {
   const dialogRef = useRef<HTMLDialogElement>(null);
   const triggerRef = useRef<HTMLButtonElement>(null);
   const titleId = useId();
   const lockedStyles = useRef<{
      overflow: string;
      paddingRight: string;
   } | null>(null);
   const pressedBackdrop = useRef(false);

   useEffect(() => {
      return () => {
         const previous = lockedStyles.current;
         if (!previous) return;

         document.body.style.overflow = previous.overflow;
         document.body.style.paddingRight = previous.paddingRight;
      };
   }, []);

   function openViewer() {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;

      // Let the native dialog restore focus to this trigger on close.
      triggerRef.current?.focus({ preventScroll: true });

      const scrollbarWidth =
         window.innerWidth - document.documentElement.clientWidth;

      lockedStyles.current = {
         overflow: document.body.style.overflow,
         paddingRight: document.body.style.paddingRight,
      };
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
         document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      dialog.showModal();
   }

   function closeViewer() {
      dialogRef.current?.close();
   }

   function restoreScroll() {
      const previous = lockedStyles.current;
      if (!previous) return;

      document.body.style.overflow = previous.overflow;
      document.body.style.paddingRight = previous.paddingRight;
      lockedStyles.current = null;
   }

   function handleBackdropPress(event: MouseEvent<HTMLDialogElement>) {
      pressedBackdrop.current = event.target === dialogRef.current;
   }

   function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
      const pressedOnBackdrop = pressedBackdrop.current;
      pressedBackdrop.current = false;

      if (pressedOnBackdrop && event.target === dialogRef.current) {
         closeViewer();
      }
   }

   return (
      <article className="group relative h-full overflow-hidden rounded-lg border border-gray-800 bg-gray-900 transition-all duration-300 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
         {/* Image Container */}
         <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-800">
            <Image
               src={imageUrl}
               alt={title}
               className="object-cover transition-transform duration-300 group-hover:scale-105"
               fill
               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
         </div>

         {/* Content */}
         <div className="p-5">
            <h3 className="mb-3 line-clamp-2 text-lg font-semibold text-white transition-colors group-hover:text-purple-400">
               {title}
            </h3>

            <div className="text-sm">
               <a
                  href={issuerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-20 text-gray-400 transition-colors hover:text-blue-400"
               >
                  {issuer}
               </a>
            </div>
         </div>

         {/* Whole-card trigger */}
         <button
            ref={triggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-label={`View certificate: ${title}`}
            onClick={openViewer}
            className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:outline-none focus-visible:ring-inset"
         />

         {/* Certificate viewer */}
         <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClose={restoreScroll}
            onMouseDown={handleBackdropPress}
            onClick={handleBackdropClick}
            className="certificate-dialog m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-xl border border-gray-800 bg-gray-900 p-0 text-left text-gray-300 shadow-2xl open:flex open:flex-col"
         >
            <div className="relative flex min-h-0 flex-1 flex-col">
               <button
                  type="button"
                  onClick={closeViewer}
                  aria-label="Close certificate viewer"
                  className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:outline-none"
               >
                  <HiXMark className="text-xl" aria-hidden="true" />
               </button>

               <div className="min-h-0 flex-1 overflow-y-auto">
                  <div className="relative aspect-[4/3] w-full bg-black/40">
                     <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes={VIEWER_IMAGE_SIZES}
                        className="object-contain"
                     />
                  </div>

                  <div className="p-5 sm:p-6">
                     <h2
                        id={titleId}
                        className="mb-2 text-xl font-semibold text-white sm:text-2xl"
                     >
                        {title}
                     </h2>
                     <a
                        href={issuerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-400 transition-colors hover:text-blue-400"
                     >
                        {issuer}
                     </a>
                  </div>
               </div>
            </div>
         </dialog>
      </article>
   );
}
