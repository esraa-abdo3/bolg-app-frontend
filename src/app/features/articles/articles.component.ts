import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { PostService } from '../../core/services/post.service';
import { AuthService } from '../../core/services/auth.service';
import { Post, PostAuthor, PostsResponse } from '../../shared/models/post.model';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './articles.component.html',
})
export class ArticlesComponent implements OnInit {
  private postService: PostService = inject(PostService);
  private auth: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  posts = signal<Post[]>([]);
  loading = signal<boolean>(true);
  error = signal<string>('');
  deletingId = signal<string | null>(null);
  currentUser = signal<User | null>(null);

  ngOnInit(): void {
    this.currentUser.set(this.auth.currentUser);
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading.set(true);
    this.error.set('');
    const user = this.currentUser();
    const call = user?.role === 'manager'
      ? this.postService.getAllPosts()
      : this.postService.getMyFeed();

    call.subscribe({
      next: (res: PostsResponse) => {
        this.posts.set(res.data);
        this.loading.set(false);
      },
      error: (err: { error?: { msg?: string } }) => {
        this.error.set(err?.error?.msg || 'Failed to load articles. Please try again.');
        this.loading.set(false);
      }
    });
  }

  isOwner(post: Post): boolean {
    const user = this.currentUser();
    if (!user) return false;
    const authorId = this.isPostAuthorObj(post.author) ? post.author._id : post.author;
    return authorId === user._id || user.role === 'manager';
  }

  isPostAuthorObj(author: string | PostAuthor): author is PostAuthor {
    return typeof author === 'object' && author !== null;
  }

  getAuthorName(post: Post): string {
    return this.isPostAuthorObj(post.author) ? post.author.username : 'Unknown';
  }

  editPost(post: Post): void {
    this.router.navigate(['/editor'], { queryParams: { id: post._id } });
  }

  deletePost(post: Post): void {
    if (!confirm(`Delete "${post.title}"?\nThis action cannot be undone.`)) return;
    this.deletingId.set(post._id);
    this.postService.deletePost(post._id).subscribe({
      next: () => {
        this.posts.update(all => all.filter(p => p._id !== post._id));
        this.deletingId.set(null);
      },
      error: (err: { error?: { msg?: string } }) => {
        alert(err?.error?.msg || 'Failed to delete article.');
        this.deletingId.set(null);
      }
    });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
