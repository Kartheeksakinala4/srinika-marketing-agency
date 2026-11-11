import Image from "next/image";
import Link from "next/link";
import { coverAlt, formatPostDate, type BlogPost } from "@/content/blog";

/** Blog list card (image, category, title, description, date · reading time). */
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group">
      <Link href={`/${post.slug}`} className="block">
        <div className="aspect-[16/10] overflow-hidden">
          <Image
            src={post.cover}
            alt={coverAlt(post.slug)}
            width={1216}
            height={896}
            sizes="(min-width: 768px) 360px, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p className="mt-5 text-[13px] tracking-[0.02em] uppercase">{post.categories[0]}</p>
        <h3 className="mt-2 font-heading text-[20px] leading-[1.3] font-bold desk:text-[22px] text-ink group-hover:text-primary">{post.name}</h3>
        <p className="mt-3 text-[14px] leading-[1.5]">{post.description}</p>
        <p className="mt-3 text-[13px]">
          {formatPostDate(post.date)} · {post.minutesToRead} min read
        </p>
      </Link>
    </article>
  );
}
