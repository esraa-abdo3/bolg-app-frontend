import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { PostService } from '../../core/services/post.service';
import { SinglePostResponse } from '../../shared/models/post.model';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './editor.component.html',
})
export class EditorComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private postService: PostService = inject(PostService);
  private router: Router = inject(Router);
  private route: ActivatedRoute = inject(ActivatedRoute);

  loading = signal<boolean>(false);
  loadingPost = signal<boolean>(false);
  error = signal<string>('');
  success = signal<string>('');
  editId = signal<string | null>(null);
  selectedImages = signal<File[]>([]);

  form: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(10)]]
  });

  get f() { return this.form.controls; }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');
    this.editId.set(id);
    if (id) {
      this.loadingPost.set(true);
      this.postService.getPostById(id).subscribe({
        next: (res: SinglePostResponse) => {
          this.form.patchValue({ title: res.data.title, content: res.data.content });
          this.loadingPost.set(false);
        },
        error: () => {
          this.error.set('Failed to load article for editing.');
          this.loadingPost.set(false);
        }
      });
    }
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.selectedImages.set(Array.from(input.files));
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');
    this.success.set('');

    const formData = new FormData();
    formData.append('title', this.form.value.title ?? '');
    formData.append('content', this.form.value.content ?? '');
    this.selectedImages().forEach((file: File) => formData.append('images', file));

    const id = this.editId();
    const call = id
      ? this.postService.updatePost(id, formData)
      : this.postService.createPost(formData);

    call.subscribe({
      next: () => {
        this.success.set(id ? 'Article updated successfully!' : 'Article published!');
        setTimeout(() => this.router.navigate(['/articles']), 1200);
      },
      error: (err: { error?: { msg?: string } }) => {
        this.error.set(err?.error?.msg || 'Failed to save article. Please try again.');
        this.loading.set(false);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/articles']);
  }
}
