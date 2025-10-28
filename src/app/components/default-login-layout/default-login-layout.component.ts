import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-default-login-layout',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './default-login-layout.component.html',
  styleUrl: './default-login-layout.component.scss',
})
export class DefaultLoginLayoutComponent {
  //@Input() title: string = '';
  //@Input() primaryBtnText: string = '';
  //@Input() secondaryBtnText: string = '';
  @Input() disablePrimaryBtn: boolean = false;
  //@Output('submit') onSubmit = new EventEmitter();
  //@Output('navidate') onNavigate = new EventEmitter();

 constructor(
      private router: Router,
      private loginService: LoginService,
      private toastService: ToastrService
    ) {}

  loginForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [
          Validators.required,
          Validators.minLength(6),
        ]),
      });
  
  onSubmit(){
    this.loginService.login(this.loginForm.value.email ?? '', this.loginForm.value.password ?? '')
      .subscribe({
        next: () => {
        this.toastService.success('Login feito com sucesso!');
        this.authenticatedPage();
        },
        error: (err) => {
        if (!err.status) {
          this.toastService.error('Erro de conexão com o servidor. Tente novamente mais tarde.');
        } else if (err.status === 401) {
          this.toastService.error('Usuário ou senha inválidos!');
        } else if (err.status === 403) {
          this.toastService.error('Usuário não cadastrado!');
        } else {
          this.toastService.error('Ocorreu um erro inesperado. Tente novamente.');
        }
      }
      }); 
      
  }

  navigate() {
    this.router.navigate(['signup']);
  }

  authenticatedPage(){
    this.router.navigate(['User']);
  }
}
