<template>
    <div class="login">
        <div class="login_title">
            <div class="login_logo">
                <img class="login_logo" src="@/assets/images/logo.png" alt="" v-if="env === 'production'">
            </div>
            <div class="title">
                <span class="top">{{ title }}</span>
                <span class="bottom" v-if="env === 'production'">Shanxi Expressway Production Protection System</span>
            </div>
        </div>
        <el-form ref="form" :model="user" :rules="rules" class="login-form">
            <h3 class="title1">修改密码</h3>

            <el-form-item label="旧密码" prop="oldPassword">
                <el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
                <el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" show-password />
            </el-form-item>
            <el-form-item label="确认密码" prop="confirmPassword">
                <el-input v-model="user.confirmPassword" placeholder="请确认新密码" type="password" show-password />
            </el-form-item>

            <el-form-item style="width:100%;">
                <el-button :loading="loading" size="medium" type="primary" style="width:100%;"
                    @click.native.prevent="submit">
                    <span v-if="!loading">修 改</span>
                    <span v-else>登 录 中...</span>
                </el-button>
            </el-form-item>
        </el-form>
        <!--  底部  -->
        <!-- <div class="el-login-footer">
            <span>Copyright@2023 山西高速 All Rights Reserved.</span>
        </div> -->
    </div>
</template>

<script>
import { updateUserPwd } from "@/api/system/user";
import { getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
export default {
    data() {
        const equalToPassword = (rule, value, callback) => {
            if (this.user.newPassword !== value) {
                callback(new Error("两次输入的密码不一致"));
            } else {
                callback();
            }
        };
        return {
                  env:process.env.NODE_ENV,
                title:process.env.VUE_APP_TITLE,
            user: {
                oldPassword: undefined,
                newPassword: undefined,
                confirmPassword: undefined
            },
            // 表单校验
            rules: {
                oldPassword: [
                    { required: true, message: "旧密码不能为空", trigger: "change" }
                ],
                newPassword: [
                    // { required: true, message: "密码包括字母大小写（区分大小写）、数字、符号，最少8位数！", trigger: "blur" },
                    {
                        required: true,
                        pattern: sessionStorage.getItem('passwordComplexity') || /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{12,}$/,
                        message: (() => {
                            try {
                                const complexity = String(sessionStorage.getItem('passwordComplexity'));
                                // 切割出最小位数 如: {12}
                                const minLengthMatch = complexity.match(/\{(\d+),\}/)[1];
                                console.log(minLengthMatch);
                                return `密码包括字母大小写（区分大小写）、数字、符号，最少 ${minLengthMatch || 12} 位数！`;
                            } catch (e) {
                                // 如果发生错误，则回退到默认值 12
                                return `密码包括字母大小写（区分大小写）、数字、符号，最少 12 位数！`;
                            }
                        })(),
                        trigger: 'blur'
                    }
                ],


                confirmPassword: [
                    { required: true, message: "确认密码不能为空", trigger: "blur" },
                    { required: true, validator: equalToPassword, trigger: "blur" }
                ]
            },
            loading: false,

        };
    },

    methods: {
        submit() {
            this.$refs["form"].validate(valid => {
                if (valid) {

                    getPublicKey().then(res => {
                        const encryptor = new JSEncrypt();
                        encryptor.setPublicKey(res.data); // 设置公钥
                        let oldPassword = encryptor.encrypt(this.user.oldPassword);
                        let newPassword = encryptor.encrypt(this.user.newPassword);
                        updateUserPwd(oldPassword, newPassword).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            if (localStorage.getItem('passwordNotModified')) {
                                // 修改成功后清除 三个月未修改密码字段
                                localStorage.clear('passwordNotModified')
                                location.href = "/index";
                                return
                            }

                            this.$store.dispatch("LogOut").then(() => {
                                location.href = "/index";
                            });
                        });
                    })

                    // updateUserPwd(this.user.oldPassword, this.user.newPassword).then(response => {
                    //     this.$modal.msgSuccess("修改成功");
                    //     this.$store.dispatch("LogOut").then(() => {
                    //         location.href = "/index";
                    //     });
                    // });
                }
            });
        },
    },
}
</script>

<style lang="scss" scoped>
.login {
    display: flex;
    justify-content: center;
    // align-items: ;
    height: 100%;
    background-image: url("../assets/images/login-background3.png");
    background-size: cover;


    .login_title {
        position: fixed;
        top: 10%;
        display: flex;
        align-items: center;

        .login_logo {
            width: 80px;
            height: 80px;
            object-fit: cover;
        }

        .title {
            margin-left: 20px;
            font-family: Microsoft YaHei;
            font-weight: 400;
            color: #fff;
            font-size: 21px;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            text-align: center;

            .top {
                font-size: 41px;
                letter-spacing: 4px;
            }
        }
    }

}


.login-form {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 6px;
    background: #ffffff;
    width: 400px;
    padding: 25px 25px 5px 25px;

    .el-input {
        height: 38px;

        input {
            height: 38px;
        }
    }

    .input-icon {
        height: 39px;
        width: 14px;
        margin-left: 2px;
    }
}

.el-login-footer {
    height: 40px;
    line-height: 40px;
    position: fixed;
    bottom: 0;
    width: 100%;
    text-align: center;
    color: #fff;
    font-family: Arial;
    font-size: 12px;
    letter-spacing: 1px;
}
</style>