<template>
  <div>
    <el-dialog :title="title" :visible.sync="dialogFormVisible" @close="close">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model.trim="form.title" maxlength="20"></el-input>
        </el-form-item>
        <el-form-item label="子标题" prop="subTitle">
          <el-input v-model.trim="form.subTitle" maxlength="20"></el-input>
        </el-form-item>
        <el-form-item label="图片" prop="imageUrl">
          <el-upload
            ref="imageUrl"
            :file-list="imageUrlfileList"
            action="imageUrl"
            :before-upload="imageUrlBeforeUpload"
            name="file"
            :http-request="uploadImage"
          >
            <!-- <img v-if="form.imageUrl" :src="form.imageUrl" class="pix" />
          <i v-else class="el-icon-plus"></i> -->
            <el-button size="small" type="primary" icon="el-icon-upload">
              点击上传
            </el-button>
          </el-upload>
          <!-- <el-input v-model="form.imageUrl" maxlength="20"></el-input> -->
        </el-form-item>
        <el-form-item label="内容" prop="context" class="vab-quill-content">
          <vab-quill
            v-model="form.context"
            :min-height="400"
            :options="options"
          ></vab-quill>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="handleSee()">预览效果</el-button>
        <el-button type="primary" @click="handleSave()">保 存</el-button>
      </div>
    </el-dialog>
    <!-- //预览效果 -->
    <el-dialog
      title="预览效果"
      :visible.sync="dialogTableVisible"
      append-to-body
    >
      <div style="min-height: 60vh">
        <h1 class="news-title">{{ form.title }}</h1>
        <div class="news-content" v-html="form.context"></div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { Register, updateUserInfo } from '@/api/user'
  import vabQuill from '@/plugins/vabQuill'
  import { upload, download } from '@/api/upload'
  import { addNews, getNewsDetail } from '@/api/new'
  import { uuid, parseTime } from '@/utils/index'
  import store from '@/store'
  export default {
    name: 'EditorForm',
    components: { vabQuill },
    data() {
      return {
        options: {
          theme: 'snow',
          bounds: document.body,
          debug: 'warn',
          modules: {
            toolbar: [
              ['bold', 'italic', 'underline', 'strike'],
              [{ header: [1, 2, 3, 4, 5, 6, false] }],
              [{ size: ['small', false, 'large', 'huge'] }],
              [{ color: [] }, { background: [] }],
              ['blockquote', 'code-block'],
              [{ list: 'ordered' }, { list: 'bullet' }],
              [{ script: 'sub' }, { script: 'super' }],
              [{ indent: '-1' }, { indent: '+1' }],
              [{ align: [] }],
              [{ direction: 'rtl' }],
              [{ font: [] }],
              ['clean'],
              ['link', 'image'],
            ],
          },
          placeholder: '内容...',
          readOnly: false,
        },
        borderColor: '#dcdfe6',
        dialogTableVisible: false,
        imageUrlfileList: [],
        form: {
          browseCount: 0, //浏览量
          context: '',
          imageUrl: '',
          infoId: '', //随机id
          publishDate: '',
          publisherId: '', //上传者id
          publisherName: '',
          subTitle: '',
          title: '',
        },
        rules: {
          title: [{ required: true, trigger: 'blur', message: '请输入标题' }],
          subTitle: [
            { required: true, trigger: 'blur', message: '请输入子标题' },
          ],
          imageUrl: [
            { required: true, trigger: 'blur', message: '请上传预览图' },
          ],
          context: [{ required: true, trigger: 'blur', message: '请输入正文' }],
        },
        title: '',
        dialogFormVisible: false,
        show: false,
      }
    },
    created() {
      // this.form.roleId=this.StatusOptions[3].key
    },

    methods: {
      showEdit(row) {
        if (!row) {
          this.title = '新建资讯'
          this.show = false
        } else {
          this.title = '修改资讯'
          this.show = true
          console.log(row)
          this.form = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['form'].resetFields()
        this.form = this.$options.data().form
        this.dialogFormVisible = false
      },
      imageUrlBeforeUpload(file) {
        let isRightSize = file.size / 1024 / 1024 < 2
        if (!isRightSize) {
          this.$message.error('文件大小超过 2MB')
        }
        return isRightSize
      },
      async uploadImage(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.form.imageUrl = data.body.fileId
      },
      handleSee() {
        this.$refs['form'].validate((valid) => {
          this.$refs.form.validateField('context', (errorMsg) => {})
          if (valid) {
            this.dialogTableVisible = true
          } else {
            return false
          }
        })
      },
      async add() {
        const formatData = {}
        formatData = this.form
        formatData.browseCount = 0
        formatData.infoId = uuid(32)
        formatData.publisherId = store.getters['user/userId']
        formatData.publisherName = store.getters['user/username']
        let time = new Date()
        formatData.publishDate = parseTime(time)
        const { data } = await addNews(this.form)
        console.log(data)
      },
      handleSave() {
        this.$refs['form'].validate(async (valid) => {
          this.$refs.form.validateField('context', (errorMsg) => {
            console.log(this.form)
          })
          if (valid) {
            console.log(this.form)
            if (this.title == '新建资讯') {
              let formatData = {}
              formatData = this.form
              formatData.browseCount = 0
              formatData.infoId = uuid(32)
              formatData.publisherId = store.getters['user/userId']
              formatData.publisherName = store.getters['user/username']
              let time = new Date()
              formatData.publishDate = parseTime(time)
              const { data } = await addNews(this.form)
              console.log(data)
              if (data.message == '成功') {
                this.$baseMessage('成功', 'success')
                this.$emit('fetch-data')
                this.close()
              }
            } else {
              return false
            }
          } else {
            return false
          }
        })
      },
    },
  }
</script>
