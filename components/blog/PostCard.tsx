import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { coverAlt, formatPostDate, type BlogPost } from "@/content/blog";

/** Blog card (reference card style): image with category badge, uppercase title, meta row. */
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group overflow-hidden rounded-[10px] border border-line bg-white p-3 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
      <Link href={`/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[8px]">
          <Image
            src={post.cover}
            alt={coverAlt(post.slug)}
            width={1216}
            height={896}
            sizes="(min-width: 768px) 380px, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-md bg-base px-3 py-1 text-[12px] font-semibold tracking-wide text-white uppercase">{post.categories[0]}</span>
        </div>
        <div className="px-3 pt-5 pb-3">
          <p className="flex flex-wrap gap-4 text-[13px]">
            <span className="flex items-center gap-1.5">
              <CalendarDays aria-hidden size={14} className="text-base" /> {formatPostDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock aria-hidden size={14} className="text-base" /> {post.minutesToRead} min read
            </span>
          </p>
          <h3 className="mt-3 text-[20px] leading-[1.35] font-bold uppercase transition-colors group-hover:text-base">{post.name}</h3>
          <p className="mt-3 text-[15px]">{post.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-base">
            Read Article <ArrowRight aria-hidden size={14} />
          </span>
        </div>
      </Link>
    </article>
  );
}
