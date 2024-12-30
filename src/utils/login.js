import { encrypt, decrypt } from "@/utils/jsencrypt";
import Cookies from "js-cookie";
import { getCodeImg, getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
import store from "../store";
import router from "../router";

export const login = (isLookDataAccount) => {
    console.log(isLookDataAccount);
    // 点记住密码存储 密码
    // Cookies.set("username", '大屏演示', { expires: 120 });
    // Cookies.set("rememberPassword", 'Szjk@2024@', { expires: 120, });
    // Cookies.set("password", encrypt('Szjk@2024@'), { expires: 120 });
    // Cookies.set("rememberMe", true, {
    //     expires: 120,
    // });
    Cookies.set("username", '', { expires: 120 });
    Cookies.set("rememberPassword", '', { expires: 120, });
    Cookies.set("password", encrypt(''), { expires: 120 });
    Cookies.set("rememberMe", false, {
        expires: 120,
    });



    // 获取uuid
    getCodeImg().then((res1) => {
        let uuid = res1.data.uuid;
        let currentUserName = isLookDataAccount ? '晋e行' : '大屏演示'
        let currentPassWord = isLookDataAccount ? 'Rtp2pAoHzkp3BuzqagUESiIGHNWScsHz,' : '3*G$TL^h@2im'
        // 获取公钥
        getPublicKey().then(res => {
            const encryptor = new JSEncrypt();
            encryptor.setPublicKey(res.data); // 设置公钥
            // 加密
            let encryptPwd = encryptor.encrypt(currentPassWord);

            // 登录
            store.dispatch("Login", { username: currentUserName, password: encryptPwd, uuid }).then(res => {
                // 菜单收缩
                store.dispatch("app/toggleSideBar");

                // 跳转首页
                router.push({ path: "/" }).catch(() => { });
            })



        })


    });







}